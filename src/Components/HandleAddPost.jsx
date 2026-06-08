import { useState } from 'react'

const handleAddPost = async (title, body) => {
  const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      title: title,
      body: body,
      userId: 1
    })
  });

  const data = await response.json();
  console.log('Nowy post:', data);
};

export default handleAddPost;