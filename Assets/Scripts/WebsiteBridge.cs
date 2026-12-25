using UnityEngine;
using System.Runtime.InteropServices;

public class WebsiteBridge : MonoBehaviour
{
    public string websiteBaseUrl = "https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/";

#if UNITY_WEBGL && !UNITY_EDITOR
    [DllImport("__Internal")]
    private static extern void ShowDecoratorLink(string url);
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

#if UNITY_WEBGL && !UNITY_EDITOR
        ShowDecoratorLink(url);
#else
        Application.OpenURL(url);
#endif
    }
}
