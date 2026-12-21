/* Homepage stack + goal picker (docs/index.md).
   Each goal sends people to one guide. A goal can have a different guide per stack:
   add the stack's key (cf, lucee, java, docker) next to "all". */
(function () {
  var root = document.querySelector(".frh-pickers");
  if (!root) return;

  var STACKS = { cf: "Adobe ColdFusion", lucee: "Lucee", java: "Java", docker: "Docker" };
  var GOALS = {
    install: {
      label: "Install FusionReactor on",
      cf: ["ColdFusion & databases", "/Best-Practices/Installation/CF-guide/"],
      lucee: ["Java/Lucee & databases", "/Best-Practices/Installation/Lucee-Java-guide/"],
      java: ["Java/Lucee & databases", "/Best-Practices/Installation/Lucee-Java-guide/"],
      docker: ["Install FusionReactor in Docker", "/Monitor-your-data/FR-Agent/Installation/Docker/"]
    },
    slow: {
      label: "Find a slowdown in",
      all: ["How to identify the real cause of slow requests", "/Getting-started/Troubleshooting/identify-slow-requests/"]
    },
    alerts: {
      label: "Set up alerts for",
      all: ["How to get alerts for slow requests", "/Getting-started/Troubleshooting/alerts-slow-requests/"]
    },
    license: {
      label: "Manage your license for",
      all: ["Managing your license key", "/Getting-started/Tutorials/Common-issues/managing-license-keys/"]
    }
  };

  var choice = { stack: "cf", goal: "install" };
  var text = document.getElementById("frh-path-text");
  var link = document.getElementById("frh-path-link");

  function update() {
    var goal = GOALS[choice.goal];
    var guide = goal[choice.stack] || goal.all;
    text.textContent = goal.label + " " + STACKS[choice.stack] + ": " + guide[0];
    link.setAttribute("href", guide[1]);
  }

  root.querySelectorAll("[data-frh-group]").forEach(function (group) {
    var name = group.getAttribute("data-frh-group");
    group.querySelectorAll(".frh-option").forEach(function (btn) {
      btn.addEventListener("click", function () {
        group.querySelectorAll(".frh-option").forEach(function (b) {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        choice[name] = btn.getAttribute("data-frh-value");
        update();
      });
    });
  });
  update();
})();
