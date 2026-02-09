$MavenVersion = "3.9.6"
$MavenUrl = "https://repo.maven.apache.org/maven2/org/apache/maven/apache-maven/$MavenVersion/apache-maven-$MavenVersion-bin.zip"
$MavenZip = "maven.zip"
$MavenDir = "maven_dist"

Write-Host "Attempting downoad from $MavenUrl"

# Try curl first
if (Get-Command curl.exe -ErrorAction SilentlyContinue) {
    Write-Host "Using curl.exe..."
    curl.exe -L -o $MavenZip $MavenUrl
}
else {
    Write-Host "Using Invoke-WebRequest..."
    # Fix for TLS 1.2 issues in older PS
    [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
    Invoke-WebRequest -Uri $MavenUrl -OutFile $MavenZip
}

if (!(Test-Path $MavenZip)) {
    Write-Error "Download failed. Please install Maven manually."
    exit 1
}

Write-Host "Extracting..."
Expand-Archive -Path $MavenZip -DestinationPath $MavenDir -Force

$MvnBin = "$PWD\$MavenDir\apache-maven-$MavenVersion\bin\mvn.cmd"

if (!(Test-Path $MvnBin)) {
    Write-Error "Maven binary not found at $MvnBin"
    exit 1
}

Write-Host "Starting Spring Boot..."
& $MvnBin spring-boot:run
