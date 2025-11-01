# Gangetabel-spil Docker

## Build the image
```powershell
docker build -t gangetabel-spil .
```

## Run the container
```powershell
docker run -d -p 8080:80 --name gangetabel gangetabel-spil
```

The app will be available at http://localhost:8080

## Stop the container
```powershell
docker stop gangetabel
```

## Remove the container
```powershell
docker rm gangetabel
```
