import { useState, useEffect } from 'react';

const response = {
  page: 1,
  results: [
    {
      userId: 1,
      id: 1,
      title: "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
      body: "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto",
      image: "https://picsum.photos/500",
    },
    {
      userId: 1,
      id: 2,
      title: "qui est esse",
      body: "est rerum tempore vitae\nsequi sint nihil reprehenderit dolor beatae ea dolores neque\nfugiat blanditiis voluptate porro vel nihil molestiae ut reiciendis\nqui aperiam non debitis possimus qui neque nisi nulla",
      image: "https://picsum.photos/500",
    },
    {
      userId: 1,
      id: 3,
      title: "ea molestias quasi exercitationem repellat qui ipsa sit aut",
      body: "et iusto sed quo iure\nvoluptatem occaecati omnis eligendi aut ad\nvoluptatem doloribus vel accusantium quis pariatur\nmolestiae porro eius odio et labore et velit aut",
      image: "https://picsum.photos/500",
    },
    {
      userId: 1,
      id: 4,
      title: "eum et est occaecati",
      body: "ullam et saepe reiciendis voluptatem adipisci\nsit amet autem assumenda provident rerum culpa\nquis hic commodi nesciunt rem tenetur doloremque ipsam iure\nquis sunt voluptatem rerum illo velit",
      image: "https://picsum.photos/500",
    },
    {
      userId: 1,
      id: 5,
      title: "nesciunt quas odio",
      body: "repudiandae veniam quaerat sunt sed\nalias aut fugiat sit autem sed est\nvoluptatem omnis possimus esse voluptatibus quis\nest aut tenetur dolor neque",
      image: "https://picsum.photos/500",
    },
  ],
};

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center bg-gray-800 text-white p-4">
      <h1 className="text-xl font-bold">Otniel Kristian</h1>
      <ul className="flex gap-4">
        <li className="cursor-pointer">Home</li>
        <li className="cursor-pointer">Profile</li>
        <li className="cursor-pointer">Contact</li>
      </ul>
    </nav>
  );
};

const CardList = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-4">
      {response.results.map((item) => (
        <div key={item.id} className="border rounded shadow p-4">
          <img src={item.image} alt={item.title} className="w-full h-48 object-cover mb-4" />
          <h2 className="font-bold text-lg mb-2">{item.title}</h2>
          <p className="text-sm">{item.body}</p>
        </div>
      ))}
    </div>
  );
};

const Counter = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count !== 0 && count % 10 === 0) {
      alert("Angka habis dibagi oleh 10");
    }
  }, [count]);

  return (
    <div className="flex flex-col items-center justify-center p-8 mt-8 border-t">
      <h2 className="text-2xl font-bold mb-4">Counter Demo</h2>
      <p className="text-2xl mb-4">{count}</p>
      <div className="flex gap-4">
        <button onClick={() => setCount(count - 1)} className="bg-blue-200 px-4 py-2 rounded">-</button>
        <button onClick={() => setCount(0)} className="bg-blue-300 px-4 py-2 rounded">Reset</button>
        <button onClick={() => setCount(count + 1)} className="bg-blue-200 px-4 py-2 rounded">+</button>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <div>
      <Navbar />
      <CardList />
      <Counter />
    </div>
  );
}