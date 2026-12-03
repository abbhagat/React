import React, {useEffect, useState} from 'react'
import axios from "axios";

export const UseEffectHook = () => {

  const [count, setCount]     = useState(0);
  const [x, setX]             = useState(0);
  const [y, setY]             = useState(0);
  const [name, setName]       = useState('');
  const [display, setDisplay] = useState(true);
  const [timer, setTimer]     = useState(0)
  const [post, setPost]       = useState({})
  const [posts, setPosts]     = useState([])
  const [id, setId]           = useState(1)
  const [postId, setPostId]   = useState(1)

  const handleMouseMove = (e) => {
    console.log('Mouse Event');
    setX(e.clientX);
    setY(e.clientY);
  }

  // Called after every render or re-render of the component
  useEffect(() => {
    document.title = `You clicked ${count} times`;
    console.log('useEffect called');
  }, [count]); // Dependency array, effect will run only when 'count' changes

  useEffect(() => {
    console.log('Mouse Event Listener inside useEffect Hook');
    window.addEventListener('mousemove', handleMouseMove);
    // Cleanup function to remove the event listener when the component unmounts or before the next effect runs
    return () => {
      console.log('Component unmounted');
      window.removeEventListener('mousemove', handleMouseMove);
    }
  }, [display]);

  // Timer effect to update the timer every second
  useEffect(() => {
    const interval = setInterval(() => {
      setTimer(prevTimer => prevTimer + 1);
    }, 1000);
    return () => clearInterval(interval);
  },[]);

  // Fetch posts from an API when the component mounts
  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/posts')
      .then(response => {
        console.log('Fetched posts:', response.data);
        setPosts(response.data); // Set the fetched posts as an array
      })
      .catch(error => {
        console.error('Error fetching posts:', error);
      });
  }, []); // Empty dependency array means this effect runs only once when the component mounts

  // Fetch posts from post id
  useEffect(() => {
    if (id > 0) {
      axios.get(`https://jsonplaceholder.typicode.com/posts/${id}`)
        .then(response => {
          console.log('Fetched post by ID:', response.data);
          setPost(response.data); // Set the fetched post as an object and not as an array
        })
        .catch(error => {
          console.error('Error fetching post by ID:', error);
        });
    }
  }, [postId]); // Effect runs when 'id' changes

  return (
    <>
      Timer : {timer}

      <button type={"button"} onClick={() => setDisplay(!display)}>Toggle Display</button>

      {display && `Effect-Hook -> X Position: ${x} Y Position: ${y}`}

      <input type={"text"} value={name} onChange={(e) => setName(e.target.value)}/>

      <button type={"button"} onClick={() => setCount(prevCount => prevCount + 1)}>Click {count} times</button>

      API Data : {posts.length > 0 ? <ul>{posts.map(post => <li key={post.id}>{post.title}</li>)}</ul> : 'Loading...'}

      <p> Fetching post by ID</p>
      <input type={"text"} value={id} onChange={(e) => setId(Number(e.target.value))}/>
      <button type={"button"} onClick={() => setPostId(id)}>Fetch Post</button>
      API Data By Id : {post.id} - {post.title}
    </>
  )
}
