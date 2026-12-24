using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class GunController : MonoBehaviour
{
    public Transform muzzle;
    public SpriteRenderer gunSprite;

    public GameObject bulletPrefab;
    public float shotsPerSecond = 5f;

    private float nextShotTime;

    void Update()
    {
        Aim();

        if (Input.GetMouseButton(0))
        {
            if (Time.time >= nextShotTime)
            {
                Shoot();

                float fireRate = Mathf.Max(0.1f, shotsPerSecond);
                
                nextShotTime = Time.time + (1f / fireRate);
            }
        }
    }

    void Aim()
    {
        Vector3 mousePosition = Camera.main.ScreenToWorldPoint(Input.mousePosition);

        mousePosition.z = transform.position.z;

        Vector2 direction = mousePosition - transform.position;

        float angle = Mathf.Atan2(direction.y, direction.x) * Mathf.Rad2Deg;

        transform.rotation = Quaternion.Euler(0, 0, angle);

        gunSprite.flipY = mousePosition.x < transform.position.x;
    }

    void Shoot()
    {
        Instantiate(bulletPrefab, muzzle.position, muzzle.rotation);
    }
}
