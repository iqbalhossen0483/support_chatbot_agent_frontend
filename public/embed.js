(function () {
  "use strict";

  // Find the script tag to read data attributes
  var scripts = document.getElementsByTagName("script");
  var currentScript = scripts[scripts.length - 1];

  var websiteId = currentScript.getAttribute("data-website-id");
  var apiKey = currentScript.getAttribute("data-api-key");
  var position = currentScript.getAttribute("data-position") || "bottom-right";
  var primaryColor = currentScript.getAttribute("data-primary-color") || "#6366f1";
  var welcomeMessage = currentScript.getAttribute("data-welcome-message") || "Hello! How can I help you today?";

  if (!websiteId || !apiKey) {
    console.error("Chat widget: data-website-id and data-api-key are required.");
    return;
  }

  // Determine widget origin (same origin as embed script)
  var scriptSrc = currentScript.getAttribute("src");
  var origin = "";
  try {
    var url = new URL(scriptSrc, window.location.href);
    origin = url.origin;
  } catch (e) {
    origin = window.location.origin;
  }

  var isOpen = false;
  var isMobile = window.innerWidth < 480;

  // Styles
  var posRight = position === "bottom-left" ? "auto" : "20px";
  var posLeft = position === "bottom-left" ? "20px" : "auto";

  // Create toggle button
  var btn = document.createElement("button");
  btn.id = "chat-widget-btn";
  btn.setAttribute("aria-label", "Open chat");
  btn.style.cssText =
    "position:fixed;bottom:20px;z-index:99999;width:56px;height:56px;border-radius:50%;border:none;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,0.15);display:flex;align-items:center;justify-content:center;transition:transform 0.2s,background 0.2s;" +
    "background:" + primaryColor + ";right:" + posRight + ";left:" + posLeft + ";";
  btn.innerHTML =
    '<svg width="24" height="24" viewBox="0 0 24 24" fill="white"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/></svg>';

  btn.onmouseenter = function () { btn.style.transform = "scale(1.1)"; };
  btn.onmouseleave = function () { btn.style.transform = "scale(1)"; };

  // Create iframe container
  var container = document.createElement("div");
  container.id = "chat-widget-container";
  container.style.cssText =
    "position:fixed;bottom:88px;z-index:99999;display:none;border-radius:16px;overflow:hidden;box-shadow:0 8px 32px rgba(0,0,0,0.2);" +
    "right:" + posRight + ";left:" + posLeft + ";";

  if (isMobile) {
    container.style.cssText =
      "position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999;display:none;";
  } else {
    container.style.width = "380px";
    container.style.height = "520px";
  }

  // Build iframe URL
  var iframeSrc =
    origin +
    "/chat?websiteId=" + encodeURIComponent(websiteId) +
    "&primaryColor=" + encodeURIComponent(primaryColor) +
    "&welcomeMessage=" + encodeURIComponent(welcomeMessage);

  var iframe = document.createElement("iframe");
  iframe.src = iframeSrc;
  iframe.style.cssText = "width:100%;height:100%;border:none;";
  iframe.setAttribute("allow", "clipboard-read; clipboard-write");
  container.appendChild(iframe);

  // Listen for messages from iframe
  window.addEventListener("message", function (event) {
    if (event.data && event.data.type === "chat-widget-ready") {
      // Send API key securely via postMessage
      iframe.contentWindow.postMessage(
        { type: "chat-widget-config", apiKey: apiKey },
        origin
      );
    }
    if (event.data && event.data.type === "chat-widget-close") {
      toggleWidget(false);
    }
  });

  function toggleWidget(force) {
    isOpen = typeof force === "boolean" ? force : !isOpen;
    container.style.display = isOpen ? "block" : "none";
    btn.innerHTML = isOpen
      ? '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'
      : '<svg width="24" height="24" viewBox="0 0 24 24" fill="white"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/></svg>';
    btn.setAttribute("aria-label", isOpen ? "Close chat" : "Open chat");
  }

  btn.onclick = function () { toggleWidget(); };

  // Handle responsive
  window.addEventListener("resize", function () {
    var wasMobile = isMobile;
    isMobile = window.innerWidth < 480;
    if (isMobile !== wasMobile) {
      if (isMobile) {
        container.style.top = "0";
        container.style.left = "0";
        container.style.right = "0";
        container.style.bottom = "0";
        container.style.width = "auto";
        container.style.height = "auto";
        container.style.borderRadius = "0";
      } else {
        container.style.top = "auto";
        container.style.bottom = "88px";
        container.style.left = posLeft;
        container.style.right = posRight;
        container.style.width = "380px";
        container.style.height = "520px";
        container.style.borderRadius = "16px";
      }
    }
  });

  // Append to DOM
  document.body.appendChild(btn);
  document.body.appendChild(container);
})();
