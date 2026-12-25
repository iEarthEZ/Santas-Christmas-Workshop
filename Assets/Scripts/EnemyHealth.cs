using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class EnemyHealth : MonoBehaviour
{
    public int maxHealth = 3;

    public GameObject[] ornaments;

    public float dropChance = 0.15f;

    private int currentHealth;

    void Start()
    {
        currentHealth = maxHealth;
    }

    public void TakeDamage(int dmg)
    {
        currentHealth -= dmg;

        if(currentHealth <= 0)
        {
            Die();
        }
    }

    public void Die()
    {
        if (Random.value < dropChance)
        {
            int randomIndex = Random.Range(0, ornaments.Length);

            Instantiate(ornaments[randomIndex], transform.position, Quaternion.identity);
        }

        Destroy(gameObject);
    }
}
