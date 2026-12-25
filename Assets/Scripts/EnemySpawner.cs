using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class EnemySpawner : MonoBehaviour
{
    public GameObject enemyPrefab;

    public Transform[] spawnPoints;
    public float spawnRangeX = 1.5f;

    public float spawnInterval = 4f;
    public int maxAlive = 3;

    void Start()
    {
        InvokeRepeating("SpawnEnemy", 1f, spawnInterval);
    }

    void SpawnEnemy()
    {
        EnemyHealth[] enemies = FindObjectsOfType<EnemyHealth>();

        Transform platform = spawnPoints[Random.Range(0, spawnPoints.Length)];

        float randomX = platform.position.x * Random.Range(-spawnRangeX, spawnRangeX);

        Vector3 spawnPosition = new Vector3(randomX, platform.position.y, platform.position.z);

        Instantiate(enemyPrefab, spawnPosition, Quaternion.identity);
    }
}
