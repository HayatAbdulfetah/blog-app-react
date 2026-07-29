const BASE_URL = "https://dummyjson.com/posts";

/**
 * Fetch all posts with an optional limit
 */
export async function getPosts(limit = 12) {
  try {
    const response = await fetch(`${BASE_URL}?limit=${limit}`);
    if (!response.ok) {
      throw new Error("Failed to fetch posts");
    }
    const data = await response.json();
    return data.posts;
  } catch (error) {
    console.error("Error in getPosts:", error);
    throw error;
  }
}

/**
 * Fetch a single post by ID
 */
export async function getPostById(id) {
  try {
    const response = await fetch(`${BASE_URL}/${id}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch post #${id}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Error in getPostById:", error);
    throw error;
  }
}

/**
 * Fetch comments for a specific post
 */
export async function getPostComments(postId) {
  try {
    const response = await fetch(`${BASE_URL}/${postId}/comments`);
    if (!response.ok) {
      throw new Error(`Failed to fetch comments for post #${postId}`);
    }
    const data = await response.json();
    return data.comments || [];
  } catch (error) {
    console.error("Error in getPostComments:", error);
    throw error;
  }
}

/**
 * Create a new post via API (DummyJSON simulates creation)
 */
export async function createPostApi(newPost) {
  try {
    const response = await fetch(`${BASE_URL}/add`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newPost),
    });
    if (!response.ok) {
      throw new Error("Failed to create post");
    }
    return await response.json();
  } catch (error) {
    console.error("Error in createPostApi:", error);
    throw error;
  }
}