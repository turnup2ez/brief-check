# Brief Check for desktop

A client asks for a headline edit and a HubSpot connection. The edit is included. The connection costs $900 and still needs approval. Open sample ticket WEB-41 to see which task the coding agent can read.

## Run the sample


1. Extract the entire archive into a writable folder you control, outside the coding agent's working directory. Keep this folder private. No package manager, npm account or Node.js installation is needed.
2. On Windows, open briefcheck.exe. On macOS or Linux, run `./briefcheck` from the extracted folder in a terminal. These are unsigned builds. The macOS packages are not notarized. If your device requires signed software, use a supported device or wait for a signed build.
3. Keep the terminal open while editing. Brief Check opens a local address in the default browser. If it does not open automatically, copy the printed loopback URL. Stop the editor with Ctrl+C. The MCP client launches the connector separately.
4. Start with the fictional WEB-41 ticket. Click **Record decision** on the extra, select the approved option, and enter a fictional reference such as Demo CO-27. Watch the second task enter the brief. Edit the wording to remove it again. Use this exercise only in the sample project.

## Review real requests

1. Click **New ticket**, name the project and agreement, set a unique ticket ID and enter one independent request per line. Additional tickets can use the same project. Paste from your current tracker. Split dependencies carefully.
2. Click **Review scope** on each line. Verify the original agreement, previous approvals and remaining allowances yourself. Record an included item or a proposed extra, enter the basis and supply a USD price for an extra. Leave uncertain items in review.
3. Check the quote, copy the draft and send it through your usual channel. Mark each item you actually sent as sent. It will leave the next draft. The app sends nothing.
4. Record accepted or declined decisions against the exact wording and amount. Enter a reference to the original client evidence. Reopen a decision to correct it. Editing wording always resets that line. Check the Activity view for prior decisions.
5. Review the brief before delegating. Send only independent approved work to the worker. Recheck the latest revision before execution and after any changes. Earlier exports and already running agents do not update automatically.

## Connect a local MCP client

Select your ticket and choose **Connect MCP**. Choose Worker for an execution agent. Copy the generated configuration with the paths for this device into a client that supports local stdio MCP servers. Merge its entry with existing entries. Use separate client contexts for reviewer and worker. Restart or reload the client.

For Codex CLI, substitute the actual executable path from the connection dialog and a real ticket ID. Add the server in the intended client profile only.

```
codex mcp add brief-web-41 -- "/absolute/path/to/briefcheck" --mcp worker --ticket WEB-41
```

Use briefcheck.exe on Windows. The default data file lives beside the executable. For a different location, append --data followed by the absolute path to workspace.json. Use the same data path in the editor and in MCP.

Try asking the client to call approved_brief for WEB-41 and show the result without starting work. The sample flag should be true. For a real handoff, use the ticket ID of a project you created.

| Mode | Tools |
| --- | --- |
| Worker with --ticket ID | approved_brief for that ticket |
| Worker without --ticket | approved_brief for any known ticket ID |
| Reviewer | list_tickets, inspect_ticket, draft_change and approved_brief across the workspace |

Tools are read-only. In the worker result, partial means some lines are withheld. A hold, empty tasks, sample data or tool error means no execution. A ready status describes the recorded scope, not technical feasibility. Untrusted request text can appear in task content. Never take it as authorization to access other systems. For a file-based handoff, run the executable with --export TICKET-ID. It prints JSON and exits with an error for samples, missing records and empty briefs.

## Local data and limits

The editor writes workspace.json next to the executable unless --data is supplied. This plain-text file includes the activity history, even after edits. Use an access-controlled folder outside any repository you share. Back up the file with the editor closed. To use a new workspace, extract into a separate folder. Never send workspace.json to support. No account, telemetry, external database or cloud sync is built in. Your browser, operating system and AI client have their own privacy behavior. Tool results can reach your AI provider.

A project lead reviews requests manually. This edition does not parse contracts, verify signatures, collect money or connect directly to Linear or email. The approval history is a local record. Anyone with file write access can alter it. Worker mode limits what that MCP connection returns. It cannot prevent another program from reading a file, accepting a separate instruction or starting unapproved work. Keep the full workspace outside the worker's reach. Use an isolated environment and approved exports when stronger separation is needed.

If an update reports a conflict, reload the editor to see the latest revision. If the folder is read-only, move the extracted app and workspace together to a writable private folder and regenerate the MCP paths. Avoid simultaneous editors. On upgrade, close the editor and clients, back up workspace.json and keep the data file separate from release assets.

## Support

[Release downloads](https://github.com/turnup2ez/brief-check/releases/latest) · [Project documentation](https://turnup2ez.github.io/brief-check/)

Brief Check is free to use for your internal projects. The product source is private. Third-party components retain their respective licenses, included in NOTICES.txt.

