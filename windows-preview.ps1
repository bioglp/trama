$ErrorActionPreference = 'Stop'

try {
    [System.Diagnostics.Process]::GetCurrentProcess().PriorityClass = 'BelowNormal'
} catch {
    # Managed Windows environments can restrict priority changes.
}

Add-Type -AssemblyName System.Runtime.WindowsRuntime
$storageFile = [Windows.Storage.StorageFile, Windows.Storage, ContentType=WindowsRuntime]
$pdfDocument = [Windows.Data.Pdf.PdfDocument, Windows.Data.Pdf, ContentType=WindowsRuntime]
$renderOptions = [Windows.Data.Pdf.PdfPageRenderOptions, Windows.Data.Pdf, ContentType=WindowsRuntime]
$bitmapEncoder = [Windows.Graphics.Imaging.BitmapEncoder, Windows.Graphics.Imaging, ContentType=WindowsRuntime]

$asTask = [System.WindowsRuntimeSystemExtensions].GetMethods()
$asOperationTask = $asTask | Where-Object {
    $_.Name -eq 'AsTask' -and $_.IsGenericMethodDefinition -and
    $_.GetParameters().Length -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1'
} | Select-Object -First 1
$asActionTask = $asTask | Where-Object {
    $_.Name -eq 'AsTask' -and -not $_.IsGenericMethod -and
    $_.GetParameters().Length -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncAction'
} | Select-Object -First 1

function Wait-WinRtOperation($Operation, [type] $ResultType) {
    $task = $asOperationTask.MakeGenericMethod($ResultType).Invoke($null, @($Operation))
    $task.GetAwaiter().GetResult()
}

$source = Wait-WinRtOperation ($storageFile::GetFileFromPathAsync($env:TRAMA_PREVIEW_INPUT)) $storageFile
$pdf = Wait-WinRtOperation ($pdfDocument::LoadFromFileAsync($source)) $pdfDocument
if ($pdf.PageCount -eq 0) { exit 1 }

$page = $pdf.GetPage(0)
try {
    $options = [Activator]::CreateInstance($renderOptions)
    if ($page.Size.Width -ge $page.Size.Height) {
        $options.DestinationWidth = 480
    } else {
        $options.DestinationHeight = 480
    }
    $options.BitmapEncoderId = $bitmapEncoder::JpegEncoderId
    $file = [System.IO.File]::Open($env:TRAMA_PREVIEW_OUTPUT, 'CreateNew', 'ReadWrite', 'None')
    try {
        $stream = [System.IO.WindowsRuntimeStreamExtensions]::AsRandomAccessStream($file)
        try {
            $action = $page.RenderToStreamAsync($stream, $options)
            $task = $asActionTask.Invoke($null, @($action))
            $task.GetAwaiter().GetResult()
        } finally {
            $stream.Dispose()
        }
    } finally {
        $file.Dispose()
    }
} finally {
    $page.Dispose()
}
