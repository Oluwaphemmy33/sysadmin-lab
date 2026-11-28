# Sysadmin Lab

Sysadmin Lab is a browser-based training project for Windows and Microsoft systems administration. It contains eight Foundations scenarios with immediate feedback and browser-local progress, plus a hands-on Core Administration file-server lab. The curriculum outlines additional topics for Levels 2–4.

## Run locally

Serve the repository root with a static HTTP server. For example, run `python -m http.server 8000` and open <http://localhost:8000/>.

## Publish

Use GitHub Pages with the `main` branch and the repository root as the source. The site needs no build step, dependencies, server, or account to use.

## Training scope

Open **Simulator** to configure volumes and SMB shares on a simulated server. The Storage and SMB controls and the limited PowerShell command interpreter operate on the same in-page server state. The guide automatically verifies six objectives, and Reset lab restores the starting configuration. Simulated changes are scoped to the current page session.

**Launch Windows Lab** provides browser access instructions for the private Windows Server 2025 pilot. Invited learners sign into Azure and open the VM through Bastion. Azure access and Windows credentials are granted separately from the course site.
