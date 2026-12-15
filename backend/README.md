# LendLoop backend (Java / Spring Boot)

Spring Boot 3.3.5 service for LendLoop. It serves:

- `POST /api/message` — body `{ "kind": "borrow", "itemName": "Cordless drill and bit set", "ownerName": "Priya", "note": "", "name": "" }`, returns `{ "message": "...", "tips": [...], "source": "live" | "demo" }`. Kind is one of `borrow`, `thanks` or `reminder`. Empty input (no kind and no item name) or an unknown kind returns 400.
- `GET /health` (and `GET /api/health`) — `{ "status": "ok", "app": "lendloop" }`.

With `GEMINI_API_KEY` set in the environment, messages come from Google Gemini (`gemini-3.5-flash-lite`, OpenAI-compatible endpoint) and are labelled `live`. Without a key — or if the live call fails — the service answers with its rule-based demo writer and labels the result `demo`. The key is server-side only and never appears in code or the app. Messages are drafts only: the app never sends them, and the safety guidance is to meet in a public place and agree the return day before a loan.

## Run

```bash
export JAVA_HOME=/home/hatch/tools/jdk-17.0.21+9   # this VM
./mvnw test        # run the test suite
./mvnw package     # build the jar
GEMINI_API_KEY=<your key> java -jar target/lendloop-backend-1.0.0.jar
```

On this VM the Maven wrapper distribution is already cached; if `./mvnw` cannot download, use the local Maven 3.9.9 binary at `/home/hatch/tools/apache-maven-3.9.9/bin/mvn` with `-o -Dmaven.repo.local=/home/hatch/.m2/repository`. See the run report for which route this build used.

Build-verified only in this build: the service is compiled and tested locally; it is not hosted. The app calls it when a backend URL is configured and otherwise uses its on-device demo writer, labelled DEMO.
