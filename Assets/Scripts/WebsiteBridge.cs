
using UnityEngine;
using System.Runtime.InteropServices;

public class WebsiteBridge : MonoBehaviour
{
    [Header("Website Settings")]
    public string websiteBaseUrl =
        "https://iearthez.github.io//";

#if UNITY_WEBGL && !UNITY_EDITOR

    [DllImport("__Internal")]
    private static extern void OpenWebsiteInNewTab(string url);

#endif

    public void OpenDecorator()
    {
        if (OrnamentManager.Instance == null)
        {
            Debug.LogError("OrnamentManager not found!");
            return;
        }

        int red = OrnamentManager.Instance.GetCount(OrnamentType.Red);
        int blue = OrnamentManager.Instance.GetCount(OrnamentType.Blue);
        int gold = OrnamentManager.Instance.GetCount(OrnamentType.Gold);
        int green = OrnamentManager.Instance.GetCount(OrnamentType.Green);

        string url = websiteBaseUrl.TrimEnd('/') +
            "/?red=" + red +
            "&blue=" + blue +
            "&gold=" + gold +
            "&green=" + green;

        Debug.Log("Opening Christmas Decorator: " + url);

#if UNITY_WEBGL && !UNITY_EDITOR

        OpenWebsiteInNewTab(url);

#else

        Application.OpenURL(url);

#endif
    }
}
