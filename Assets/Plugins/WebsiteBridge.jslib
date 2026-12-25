mergeInto(LibraryManager.library, {
    ShowDecoratorLink: function(url) {
        var websiteURL = Pointer_stringify(url);

        if (!websiteURL || websiteURL.indexOf("YOUR-USERNAME") !== -1 || websiteURL.indexOf("YOUR-REPOSITORY") !== -1) {
            console.error("Invalid decorator URL");
            return;
        }

        var old = document.getElementById("decorator-overlay");
        if (old) old.remove();

        var overlay = document.createElement("div");
        overlay.id = "decorator-overlay";

        overlay.style.cssText = "position:fixed;inset:0;z-index:2147483647;background:rgba(10,20,15,.8);display:flex;align-items:center;justify-content:center;font-family:Arial,sans-serif;padding:20px;";

        var panel = document.createElement("div");
        panel.style.cssText = "background:#fffefa;color:#244d3b;padding:32px;border-radius:16px;text-align:center;width:100%;max-width:380px;box-sizing:border-box;";

        var title = document.createElement("h2");
        title.textContent = "Your tree is ready!";
        title.style.cssText = "margin:0 0 10px;font-size:24px;";

        var description = document.createElement("p");
        description.textContent = "Continue to the Christmas Workshop and decorate your tree.";
        description.style.cssText = "font-size:14px;line-height:1.6;color:#777;margin-bottom:22px;";

        var link = document.createElement("a");
        link.href = websiteURL;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "OPEN DECORATOR IN NEW TAB";
        link.style.cssText = "display:block;padding:14px;background:#244d3b;color:white;text-decoration:none;border-radius:9px;font-size:13px;font-weight:bold;";

        var close = document.createElement("button");
        close.textContent = "Back to game";
        close.style.cssText = "margin-top:14px;padding:10px 18px;background:#eee;border:0;border-radius:8px;cursor:pointer;color:#244d3b;";
        close.onclick = function() {
            overlay.remove();
        };

        panel.appendChild(title);
        panel.appendChild(description);
        panel.appendChild(link);
        panel.appendChild(close);
        overlay.appendChild(panel);
        document.body.appendChild(overlay);
    }
});
