mergeInto(LibraryManager.library, {

    OpenWebsiteInNewTab: function(url)
    {
        var websiteURL = Pointer_stringify(url);

        var newWindow = window.open(
            websiteURL,
            "_blank"
        );

        if (newWindow)
        {
            newWindow.opener = null;
        }
    }

});
