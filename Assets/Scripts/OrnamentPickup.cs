using UnityEngine;

public enum OrnamentType
{
    Red,
    Blue,
    Green,
    Gold
}

public class OrnamentPickup : MonoBehaviour
{
    public OrnamentType ornamentType;

    void OnTriggerEnter2D(Collider2D col)
    {
        // checking for ornament manager
        if (OrnamentManager.Instance == null)
        {
            return;
        }

        if (col.CompareTag("Player"))
        {
            OrnamentManager.Instance.CollectOrnament(ornamentType);

            Destroy(gameObject);
        }
    }
}
