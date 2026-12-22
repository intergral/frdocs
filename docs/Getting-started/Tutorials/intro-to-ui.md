# Get to know the FusionReactor UI

FusionReactor runs alongside your application server and gives you a live, in-browser view of what your app is doing right now — every request, query, and thread, as it happens. This page is a quick orientation so you know where to look when you need something.

## Open FusionReactor

FusionReactor serves its own web interface from the server it monitors. Open it in a browser at your instance's address — the URL shown at the end of installation — and sign in with your FusionReactor account.

Haven't installed the agent yet? Start with [Install FusionReactor](../install-fr.md).

## Find your way around

The icons down the left-hand side are your table of contents. Each one opens a different view of your application:

| Area | What you'll find |
|---|---|
| [Metrics](../../Data-insights/Features/Metrics/Metrics-Page.md) | A live dashboard of your instance's key numbers at a glance. |
| [Requests](../../Data-insights/Features/Requests/Request-Activity.md) | Every web request, with timing, status code, and full detail. |
| [Transactions](../../Data-insights/Features/Transactions/Transactions.md) | The work inside your requests — calls to other services and code paths. |
| [JDBC](../../Data-insights/Features/JDBC/JDBC-Monitoring.md) | Database activity: queries, slow queries, and errors. |
| [UEM & Sessions](../../Data-insights/Features/UEM/User-Experience-Monitoring.md) | Real-user experience in the browser, and who's currently active. |
| [Resources](../../Data-insights/Features/Resources/Threads.md) | The JVM underneath — threads, memory spaces, garbage collection, and CPU. |
| [Profiler](../../Data-insights/Features/Profiler/Profiler.md) | Where your CPU time actually goes, method by method. |
| [Debug](../../Data-insights/Features/Debugger/Overview.md) | The production debugger — pause a running thread on a breakpoint and inspect it. |
| [Memory](../../Data-insights/Features/Memory/Overview.md) | Heap and memory analysis for tracking down leaks. |
| [Protection](../../Data-insights/Features/Crash-protection/Crash-Protection.md) | Crash Protection — guard rails against runaway requests and low memory. |
| [Logging](../../Data-insights/Features/Logs/Logs.md) | FusionReactor's own logs, viewable right in the UI. |
| [System Resources](../../Data-insights/Features/System-Resources/CPU.md) | The host machine itself — CPU, disk, network, and processes. |

Some areas depend on your edition — Profiler, Debug, Memory, and System Resources need Enterprise, Ultimate, or Developer.

## The top bar

A few controls sit across the top of every page:

- **The FusionReactor menu** (click the logo) — settings, preferences, and your license and version details.
- **Notifications** — messages FusionReactor raises about your instance, from information to errors.
- **Enterprise Dashboard** (the globe) — a single view across every instance you monitor, if you run more than one.
- **Home** — jumps back to the page you've set as your starting point.

## Where to go next

- Want the full detail on these shared elements, the menu, and the status indicators? See the [User interface overview](../../UI/Overview.md).
- Ready to solve something specific? Try [identifying the real cause of slow requests](../Troubleshooting/identify-slow-requests.md).
