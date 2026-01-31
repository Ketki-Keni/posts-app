// import logo from './logo.svg';
import './App.css';
import { useEffect, useState } from 'react';

function App() {
  const[ posts, setPosts ] = useState([])
  const [currentPage, setCurrentPage] = useState(1)

  useEffect(() => {
    getPosts()
  },[])

  const getPosts = async () => {
    try {
      const res = await fetch ("http://jsonplaceholder.typicode.com/posts")
      
      if(res) {
        const data = await res.json()
        setPosts(data)
      }
    } 
    catch(error) {
      console.log(error)
    }
  }

  const indexOfLastPost = currentPage * 10
  const indexOfFirstPost = indexOfLastPost - 10
  const currentPosts = posts.slice(indexOfFirstPost, indexOfLastPost)

  const totalPages = Math.ceil(posts.length / 10)
  const pageNumbers = [];
  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }

  return (
    <div className="App">
      <h1>Posts</h1>
      {/* {posts.length > 0 &&
        posts.map(post => {
          return(
            <div key={post.id}>
              <p>User id: {post.userId}</p>
              <p>title: {post.title}</p>
              <p>body: {post.body}</p>
            </div>
          )

        })

      } */}
      <table style={{ width: "100%", borderCollapse: "collapse", margin: "30px" }}>
        <thead>
          <tr style={{ backgroundColor: "#f2f2f2" }}>
            <th style={{ border: "1px solid #ddd", padding: "8px" }}>ID</th>
            <th style={{ border: "1px solid #ddd", padding: "8px" }}>User ID</th>
            <th style={{ border: "1px solid #ddd", padding: "8px" }}>Title</th>
            <th style={{ border: "1px solid #ddd", padding: "8px" }}>Body</th>
          </tr>
        </thead>
        <tbody>
          {/* {posts.length > 0 && posts.map(post => ( */}
          {currentPosts.map(post => (
            <tr key={post.id}>
              <td style={{ border: "1px solid #ddd", padding: "8px" }}>{post.id}</td>
              <td style={{ border: "1px solid #ddd", padding: "8px" }}>{post.userId}</td>
              <td style={{ border: "1px solid #ddd", padding: "8px" }}>{post.title}</td>
              <td style={{ border: "1px solid #ddd", padding: "8px" }}>{post.body}</td>
            </tr>
          ))}
        </tbody>
      </table>
      
      <div style={{ display: "flex", justifyContent: "center", marginTop: "20px" }}>
        {pageNumbers.map(number => (
          <button
            key={number}
            onClick={() => setCurrentPage(number)}
            style={{
              margin: "0 5px",
              padding: "5px 10px",
              backgroundColor: number === currentPage ? "green" : "#eee",
              color: number === currentPage ? "white" : "black",
              border: "none",
              cursor: "pointer"
            }}
          >
            {number}
          </button>
        ))}
        <div style={{ marginLeft: "30px", fontWeight: "bold" }}>Total records: {posts.length}</div>
      </div>
 
    </div>
  );
}

export default App;
