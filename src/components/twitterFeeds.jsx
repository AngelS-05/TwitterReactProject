import React, { useState } from "react";
import FeedTabs from "./twitterFeedsTab.jsx";
import TwitterPost from "./twitterPost.jsx";
import TwitterPublicationInput from "./twitterPublicationInput.jsx";

const postsData = [
  {
    id: 1,
    user: {
      name: "midudev",
      handle: "@midudev",
      avatar: "https://unavatar.io/midudev",
      isVerified: true,
    },
    timestamp: "5h",
    content: `Aprendiendo a crear un clon del feed de X con React. ¡Es una gran práctica para entender cómo estructurar componentes y manejar el estado! 🚀`,
    imageUrl:
      "https://placehold.co/600x330/15202b/ffffff?text=Imagen+del+Post&font=lato",
    stats: {
      replies: 58,
      retweets: 120,
      likes: 1800,
      views: 95000,
      coments: 3000,
    },
  },
  {
    id: 2,
    user: {
      name: "Elon Musk",
      handle: "@elonmusk",
      avatar: "https://unavatar.io/elonmusk",
      isVerified: true,
    },
    timestamp: "8h",
    content: `React is a powerful library for building user interfaces. The component-based architecture is highly efficient.`,
    imageUrl: null,
    stats: {
      replies: 12000,
      retweets: 98000,
      likes: 1200000,
      views: 53000000,
      coments: 3000,
    },
  },
  {
    id: 3,
    user: {
      name: "Nicaragua",
      handle: "@visitanicaragua",
      avatar: "https://unavatar.io/twitter/visitanicaragua",
      isVerified: false,
    },
    timestamp: "1d",
    content:
      "Explorando los volcanes de Nicaragua. Una tierra de lagos y maravillas naturales. 🌋🇳🇮 ¿Cuál es tu lugar favorito?",
    imageUrl:
      "https://raiadiplomatica.info/wp-content/uploads/2023/12/Momotombo-700x467.jpg",
    stats: {
      replies: 210,
      retweets: 950,
      likes: 4200,
      views: 150000,
      coments: 3000,
    },
  },
];

const TwitterFeed = () => {
  const [activeTab, setActiveTab] = useState("forYou");

  const followingHandles = ["@midudev", "@visitanicaragua"];

  const displayedPosts = postsData.filter((post) => {
    if (activeTab === "following") {
      
      return followingHandles.includes(post.user.handle);
    }
    return true; 
  });

  return (
    <div>
      <FeedTabs activeTab={activeTab} onTabClick={setActiveTab} />
      <TwitterPublicationInput />

      {displayedPosts.map((post) => (
        <TwitterPost key={post.id} {...post} />
      ))}
    </div>
  );
};

export default TwitterFeed;
