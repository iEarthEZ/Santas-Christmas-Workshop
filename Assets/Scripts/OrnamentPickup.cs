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

    void OnCollisionEnter2D(Collision2D col)
    {
        if (col.gameObject.CompareTag("Player"))
        {
            OrnamentManager.Instance.CollectOrnament(ornamentType);

            Destroy(gameObject);
        }
    }
}
