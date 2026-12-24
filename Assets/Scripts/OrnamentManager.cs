using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using TMPro;

public class OrnamentManager : MonoBehaviour
{
    public static OrnamentManager Instance;

    // import tmpro first
    public TextMeshProUGUI counterText;

    public int totalCollected = 0;

    private Dictionary<OrnamentType, int> collected = new Dictionary<OrnamentType, int>();

    void Awake()
    {
        if (Instance != null && Instance != this)
        {
            Destroy(gameObject);
            return;
        }

        Instance = this;

        foreach (OrnamentType type in System.Enum.GetValues(typeof(OrnamentType)))
        {
            collected[type] = 0;
        }

        UpdateCounter();
    }

    public void CollectOrnament(OrnamentType type)
    {
        collected[type]++;
        totalCollected++;

        UpdateCounter();
    }

    public int GetCount(OrnamentType type)
    {
        return collected[type];
    }

    void UpdateCounter()
    {
        counterText.text = "Ornaments: " + totalCollected + "\nRed: " + GetCount(OrnamentType.Red) + "   Green: " + GetCount(OrnamentType.Green) + "\nGold: " + GetCount(OrnamentType.Gold) + "   Blue: " + GetCount(OrnamentType.Blue);
    }
}
