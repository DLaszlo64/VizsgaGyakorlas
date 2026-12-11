{
  "info": {
    "_postman_id": "27e4e2ab-31c4-4f62-9b8a-1e9fb64dae1b",
    "name": "Zenekar",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json",
    "_exporter_id": "60001857",
    "_collection_link": "https://go.postman.co/collection/60001857-27e4e2ab-31c4-4f62-9b8a-1e9fb64dae1b?source=collection_link"
  },
  "item": [
    {
      "name": "ujzenekar",
      "request": {
        "method": "POST",
        "header": [],
        "body": {
          "mode": "raw",
          "raw": "{\r\n    \"id\":9,\r\n    \"nev\":\"teszt\",\r\n    \"stilus_id\":2,\r\n    \"orszag\":\"teszt orszag\",\r\n    \"varos\": \"teszt varos\",\r\n    \"aktiv_evek\": \"2026-01-01\",\r\n    \"tagok\":\"teszt tagok\",\r\n    \"legsikeresebb_album\": \"teszt album\",\r\n    \"kep_url\": \"teszt kep\"\r\n}",
          "options": {
            "raw": {
              "language": "json"
            }
          }
        },
        "url": {
          "raw": "http://localhost:3000/ujzenekar",
          "protocol": "http",
          "host": [
            "localhost"
          ],
          "port": "3000",
          "path": [
            "ujzenekar"
          ]
        }
      },
      "response": []
    },
    {
      "name": "New Request",
      "request": {
        "method": "GET",
        "header": [],
        "body": {
          "mode": "raw",
          "raw": "{\r\n    \"id\": 9,\r\n    \"nev\": \"asd\",\r\n    \"stilus_id\":2,\r\n    \"orszag\": \"asd\",\r\n    \"varos\":\"asd\",\r\n    \"aktiv_evek\":\"asd\",\r\n    \"tagok\":\"asd\",\r\n    \"legsikeresebb_album\":\"asd\",\r\n    \"kep_url\": \"assd\"\r\n\r\n}",
          "options": {
            "raw": {
              "language": "json"
            }
          }
        },
        "url": {
          "raw": "http://localhost:3000/zenekar",
          "protocol": "http",
          "host": [
            "localhost"
          ],
          "port": "3000",
          "path": [
            "zenekar"
          ]
        }
      },
      "response": []
    }
  ]
}