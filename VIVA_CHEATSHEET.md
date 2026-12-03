# Viva Cheatsheet: Auto-Deploying AWS S3 Portfolio + Visitor Tracking + Monitoring

> **Project Title:** Auto-Deploying Personal Developer Portfolio on AWS S3 with CI/CD, Live Visitor Tracking, and Prometheus + Grafana Monitoring  
> **Time to Live:** ~15–20 minutes setup, 60-second live demo.

---

## 1. Click-by-Click Setup Checklist

### Step A: Create & Configure AWS S3 Static Website
1. Log in to the **AWS Console** → open **S3** → click **Create bucket**.
2. Enter a globally unique **Bucket name** (e.g., `sawan-portfolio-2026`), choose region **Asia Pacific (Mumbai) `ap-south-1`**.
3. Under **Object Ownership**, leave default; under **Block Public Access settings**, **UNCHECK** `Block all public access` and check the acknowledgment box. Click **Create bucket**.
4. Open your bucket → go to **Properties** tab → scroll to **Static website hosting** → click **Edit** → select **Enable** → set **Index document** to `index.html` → **Save changes**.
5. Copy the **Bucket website endpoint** shown at the bottom (looks like `http://sawan-portfolio-2026.s3-website.ap-south-1.amazonaws.com`). You will paste this into `monitoring/prometheus.yml`.
6. Go to the **Permissions** tab → scroll to **Bucket policy** → click **Edit** → paste this JSON (replace `YOUR_BUCKET_NAME` with your exact bucket name) → **Save changes**:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::YOUR_BUCKET_NAME/*"
    }
  ]
}
```

### Step B: Create IAM User & Access Keys for CI/CD
1. Open **IAM** in AWS Console → **Users** → **Create user** → name it `github-s3-deployer` → **Next**.
2. Select **Attach policies directly** → search and check **`AmazonS3FullAccess`** → **Next** → **Create user**.
3. Open `github-s3-deployer` → **Security credentials** tab → scroll to **Access keys** → click **Create access key**.
4. Choose **Third-party service** (or CLI) → check confirmation → **Create access key**.
5. Copy both **`Access key`** (`AWS_ACCESS_KEY_ID`) and **`Secret access key`** (`AWS_SECRET_ACCESS_KEY`).

### Step C: Get a 10-Second Webhook URL (Live Visitor Alerts)
**Option 1 (Recommended for Live Viva — Zero CORS issues):**
1. Open **[https://webhook.site](https://webhook.site)** in a browser tab (keep this tab open for your demo!).
2. Copy **Your unique URL** (e.g., `https://webhook.site/xxxxxxxx-xxxx-...`).
3. **Important:** Click **Edit** (top-right of Webhook.site) → check **Add CORS headers** → click **Save**. *(This allows your S3 browser page to `fetch()` POST directly to Webhook.site.)*
4. Open `index.html` and replace `YOUR_WEBHOOK_URL_HERE` with your copied URL.

**Option 2 (Discord Webhook — Note on Browser CORS):**
1. In a Discord server: **Channel Settings → Integrations → Webhooks → New Webhook → Copy Webhook URL**.
2. Paste into `index.html`. *(Note: browsers sometimes block direct `fetch()` calls to `discord.com` due to Discord's CORS headers; Webhook.site with "Add CORS headers" enabled is 100% reliable in every browser during a live viva.)*

### Step D: Push to GitHub (`github.com/GSawan`) & Add 4 GitHub Secrets
1. Create a new empty repository on **`https://github.com/GSawan`** (for example `aws-s3-portfolio-devops`, public or private).
2. Run these commands inside your project folder (Git is already initialized on `main`!):
   ```bash
   git add .
   git commit -m "Initial dark-space portfolio with CI/CD and monitoring"
   git remote add origin https://github.com/GSawan/aws-s3-portfolio-devops.git
   git push -u origin main
   ```
3. In your GitHub repo: **Settings → Secrets and variables → Actions → New repository secret**.
4. Add these **4 secrets**:
   - `AWS_ACCESS_KEY_ID` → IAM Access Key from Step B
   - `AWS_SECRET_ACCESS_KEY` → IAM Secret Key from Step B
   - `AWS_REGION` → `ap-south-1` *(optional; workflow defaults to `ap-south-1` if omitted)*
   - `S3_BUCKET_NAME` → exact bucket name from Step A (e.g., `sawan-portfolio-2026`, **no** `s3://` or `http://`)
5. Check the **Actions** tab — your `Deploy Portfolio to AWS S3` workflow will turn green and upload `index.html`! *(You can also click **Run workflow** manually anytime thanks to `workflow_dispatch`.)*

### Step E: Launch Prometheus + Blackbox Exporter + Grafana
1. Open `monitoring/prometheus.yml` and replace `http://YOUR_S3_WEBSITE_ENDPOINT_HERE` with your S3 website URL from Step A (keep `http://`!).
2. Start Docker Desktop, then run inside the `monitoring/` folder:
   ```bash
   cd monitoring
   docker compose up -d
   ```
3. Verify Prometheus is scraping cleanly: open **`http://localhost:9090/targets`** → confirm `blackbox` target state is **`UP`**.
4. Open Grafana at **`http://localhost:3000`** → log in with **`admin` / `admin`** (skip password change if prompted).
5. Connect Prometheus to Grafana:
   - Left menu → **Connections → Data sources → Add data source → Prometheus**.
   - Set **Prometheus server URL** to **`http://prometheus:9090`** *(Use container name `prometheus`, NOT `localhost`!)*
   - Click **Save & test** → should show *"Successfully queried the Prometheus API."*
6. Build your 2 Viva Graphs (**Dashboards → New → New dashboard → Add visualization → Prometheus**):
   - **Panel 1 (Website Uptime):** Query `probe_success` (Stat panel: `1` = UP, `0` = DOWN).
   - **Panel 2 (Response Latency):** Query `probe_duration_seconds` (Time series panel showing load time in seconds).

---

## 2. Line-by-Line Viva Explanation

### A. `.github/workflows/deploy.yml` (CI/CD Pipeline)
| Line / Key | Plain-English Meaning for Viva |
| :--- | :--- |
| `name: Deploy Portfolio to AWS S3` | Human-readable name displayed in the GitHub Actions UI. |
| `on: push: branches: [main]` | Event trigger: automatically runs the pipeline whenever code is pushed to `main`. |
| `workflow_dispatch:` | Also adds a manual **Run workflow** button in the GitHub Actions tab for instant re-deploys. |
| `jobs: deploy:` | Defines a deployment job named `deploy`. |
| `runs-on: ubuntu-latest` | Spins up a clean, temporary GitHub-hosted Ubuntu Linux virtual machine. |
| `uses: actions/checkout@v4` | Clones our GitHub repository files onto that temporary Ubuntu VM. |
| `uses: aws-actions/configure-aws-credentials@v4` | Authenticates the AWS CLI using encrypted GitHub Secrets (`AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_REGION`). |
| `${{ secrets.AWS_REGION \|\| 'ap-south-1' }}` | Uses `AWS_REGION` if defined in secrets, otherwise falls back to Mumbai (`ap-south-1`). |
| `aws s3 sync . s3://... --delete --exclude ...` | Uploads changed website files to S3, removes deleted files (`--delete`), and excludes `.git/*`, `.github/*`, `monitoring/*`, and `VIVA_CHEATSHEET.md` so only public site files reach S3. |

### B. `monitoring/blackbox.yml` (HTTP Prober Config)
| Line / Key | Plain-English Meaning for Viva |
| :--- | :--- |
| `modules:` | Root block declaring all probe definitions for Blackbox Exporter. |
| `http_2xx:` | Names our probe module `http_2xx` (passes only on HTTP 200–299 status codes). |
| `prober: http` | Tells Blackbox Exporter to use HTTP probing (as opposed to ICMP ping or TCP). |
| `timeout: 5s` | Marks the website as DOWN (`probe_success = 0`) if it takes longer than 5 seconds. |
| `method: GET` | Performs a standard HTTP GET request just like a real user's browser. |
| `preferred_ip_protocol: "ip4"` | Forces IPv4 resolution so Docker containers reliably connect to AWS S3. |

### C. `monitoring/prometheus.yml` (Metrics Scraper Config)
| Line / Key | Plain-English Meaning for Viva |
| :--- | :--- |
| `global: scrape_interval: 10s` | Prometheus polls the exporter every 10 seconds to record fresh metrics. |
| `job_name: "blackbox"` | Names this monitoring job `"blackbox"`. |
| `metrics_path: /probe` | Tells Prometheus to request `/probe` instead of the default `/metrics`. |
| `params: module: [http_2xx]` | Sends `?module=http_2xx` so Blackbox runs our HTTP 2xx check. |
| `static_configs: targets:` | Lists the live AWS S3 website URL we want monitored. |
| `relabel_configs:` (1st rule) | Copies `__address__` (the S3 URL) into `__param_target` (`?target=<S3_URL>`). |
| `relabel_configs:` (2nd rule) | Saves that S3 URL into the `instance` label so Grafana graphs show the website URL. |
| `relabel_configs:` (3rd rule) | Changes `__address__` to `blackbox_exporter:9115` so Prometheus connects to the Blackbox container to execute the probe. |

### D. `monitoring/docker-compose.yml` (3-Container Stack)
| Service / Line | Plain-English Meaning for Viva |
| :--- | :--- |
| `blackbox_exporter` (`prom/blackbox-exporter`) | Runs on port `9115`; receives probe requests from Prometheus and checks the live S3 URL. Mounts `./blackbox.yml`. |
| `prometheus` (`prom/prometheus`) | Runs on port `9090`; scrapes Blackbox every 10s and stores time-series metrics. Mounts `./prometheus.yml` and waits for `blackbox_exporter`. |
| `grafana` (`grafana/grafana`) | Runs on port `3000`; queries Prometheus over Docker's internal network (`http://prometheus:9090`) to render live charts. |

### E. Animated Dark-Space UI & Visitor Tracker JavaScript (`index.html`)
**Space Animation (Zero Libraries):**
- `<canvas id="space-canvas">` + `requestAnimationFrame(animateSpace)` — Draws 120 lightweight stars moving downward smoothly in pure 2D Canvas without Three.js or external bundles.
- `@keyframes nebulaDrift`, `orbitSpin`, `floatCard`, `pulseBeacon` — Pure CSS animations for the drifting cosmic nebula glow, spinning orbital ring, floating JSON telemetry card, and pulsing live green status beacon.
- `IntersectionObserver` — Fades each section upward smoothly as you scroll down.

**Visitor Tracker:**
1. `const WEBHOOK_URL = "YOUR_WEBHOOK_URL_HERE";` — Stores your target webhook endpoint; skips safely if unchanged.
2. `await fetch("https://ipapi.co/json/")` — Calls a free IP geolocation API to get approximate `city`, `country_name`, and `ip`.
3. `navigator.userAgent`, `document.referrer`, `new Date().toLocaleString()` — Reads the visitor's device/browser string, where they came from, and exact visit time.
4. `fetch(WEBHOOK_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) })` — Sends the JSON notification to your webhook.
5. `try { ... } catch (err) { ... }` — Prevents ad-blockers or network failures from ever breaking the portfolio page.
6. `window.addEventListener("DOMContentLoaded", trackVisitor)` — Triggers automatically as soon as the HTML finishes loading.

---

## 3. Top 7 Viva Questions & Short Answers

1. **Why did you host the portfolio on AWS S3 instead of an EC2 instance?**  
   Because this is a static site (pure HTML/CSS/JS) with no server-side processing. S3 gives serverless static hosting with 99.99% availability, zero OS patching or server maintenance, automatic scaling, and near-zero cost compared to keeping an EC2 VM running 24/7.

2. **Why did you use Blackbox Exporter instead of Node Exporter?**  
   Node Exporter collects OS-level metrics (CPU, RAM, disk) by reading Linux host internals, which don't exist in serverless S3 hosting. Blackbox Exporter performs external **synthetic monitoring** (HTTP uptime and response latency) from outside, just like a real user.

3. **How does your CI/CD pipeline work end-to-end?**  
   When I push a commit to `main`, GitHub Actions starts an `ubuntu-latest` runner, pulls my repo (`actions/checkout@v4`), authenticates to AWS via IAM keys stored in GitHub Secrets (`configure-aws-credentials@v4`), and runs `aws s3 sync --delete` while excluding repo and monitoring files.

4. **Why use `aws s3 sync --delete` instead of `aws s3 cp`?**  
   `sync` only uploads new or modified files (faster deployments), and `--delete` automatically removes old files from the S3 bucket if I delete them from GitHub.

5. **How does live visitor tracking work without a backend server?**  
   Client-side JavaScript fetches approximate IP/city/country from `ipapi.co/json/`, combines it with `navigator.userAgent`, `document.referrer`, and timestamp, and sends a `fetch()` POST JSON payload directly to a webhook URL—wrapped in `try/catch` so ad-blockers never break the page.

6. **Why does `prometheus.yml` need `relabel_configs`?**  
   Prometheus expects to scrape metrics directly from target servers, whereas Blackbox Exporter is an intermediary. `relabel_configs` passes our S3 URL as a `?target=` query parameter to `blackbox_exporter:9115/probe` while preserving the S3 URL as the `instance` label.

7. **What metrics do you visualize in Grafana and what do they mean?**  
   `probe_success` (`1` = HTTP 2xx OK within 5s, `0` = site down/timeout) for availability, and `probe_duration_seconds` for total HTTP response latency over time.

---

## 4. 60-Second Live Board Demo Script

- **0:00–0:15 — Trigger CI/CD Live:**  
  Open your GitHub repo in browser → edit `index.html` (e.g., add `"CI/CD"` or `"Linux"` inside a skill tag) → click **Commit changes** directly to `main`.
- **0:15–0:30 — Show Automated Deployment:**  
  Click the **Actions** tab → open the running workflow → point out the green checkmarks on Checkout, Configure AWS Credentials, and `aws s3 sync`.
- **0:30–0:40 — Show Live S3 Site Update:**  
  Switch to your live AWS S3 website tab → press `Ctrl + Shift + R` (hard refresh) → show the newly updated skill immediately live on AWS S3.
- **0:40–0:50 — Show Live Visitor Alert:**  
  Switch to your **Webhook.site** tab → point out the brand-new incoming JSON request triggered by your page refresh showing **City, Country, IP, Device/User-Agent, and Timestamp**.
- **0:50–1:00 — Show Prometheus & Grafana Monitoring:**  
  Switch to **Grafana (`http://localhost:3000`)** → point at **`probe_success = 1`** (UP) and the live **`probe_duration_seconds`** latency graph updating every 10 seconds.
