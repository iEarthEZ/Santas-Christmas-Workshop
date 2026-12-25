using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class EnemyAI : MonoBehaviour
{
    public float moveSpeed = 2f;
    public float detectionRange = 10f;

    public LayerMask groundLayer;
    public float edgeCheckDistance = 0.3f;

    private Transform player;
    private Rigidbody2D rb;
    private Collider2D col;
    private SpriteRenderer spriteRenderer;

    void Start()
    {
        rb = GetComponent<Rigidbody2D>();
        col = GetComponent<Collider2D>();
        spriteRenderer = GetComponent<SpriteRenderer>();

        GameObject playerObject = GameObject.FindGameObjectWithTag("Player");

        if(playerObject != null)
            player = playerObject.transform;
    }

    void FixedUpdate()
    {
        float distanceX = player.position.x - transform.position.x;

        if(Mathf.Abs(distanceX) > detectionRange)
        {
            rb.velocity = new Vector2(0, rb.velocity.y);
            return;
        }

        float direction = Mathf.Sign(distanceX);

        Bounds bounds = col.bounds;

        Vector2 checkPosition = new Vector2(bounds.center.x + direction * (bounds.extents.x + 0.05f), bounds.min.y + 0.05f);
        RaycastHit2D groundAhead = Physics2D.Raycast(checkPosition, Vector2.down, edgeCheckDistance, groundLayer);

        if (groundAhead.collider != null)
        {
            rb.velocity = new Vector2(
                direction * moveSpeed,
                rb.velocity.y
            );

            if (spriteRenderer != null)
                spriteRenderer.flipX = direction < 0;
        }
        else
        {
            rb.velocity = new Vector2(
                0,
                rb.velocity.y
            );
        }
    }
}
