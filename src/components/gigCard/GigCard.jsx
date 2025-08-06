import React from 'react';
import "./GigCard.scss";
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import newRequest from '../../../../api/utils/newRequest';  // Adjust path if needed

const GigCard = ({ item }) => {
  const { isLoading, error, data } = useQuery({
    queryKey: ["gigUser", item.userId],  // cache uniquely per user
    queryFn: () =>
      newRequest
        .get(`/users/${item.userId}`)
        .then((res) => res.data),
  });

  // Calculate star rating safely
  const averageRating =
    item.starNumber > 0
      ? Math.round(item.totalStars / item.starNumber)
      : 0;

  return (
    <Link to={`/gig/${item._id}`}>
      <div className="gigCard">
        <img src={item.cover} alt="Gig cover" />
        <div className="info">
          {isLoading ? (
            "Loading..."
          ) : error ? (
            "Something went wrong!"
          ) : (
            <div className="user">
              <img src={data?.img || "/img/noavatar.png"} alt="User" />
              <span>{data?.username}</span>
            </div>
          )}

          <p>{item.desc}</p>

          <div className="star">
            <img src="/img/star.png" alt="Rating" />
            <span>{averageRating}</span>
          </div>
        </div>

        <hr />

        <div className="details">
          <img src="/img/heart.png" alt="Favorite" />
          <div className="price">
            <span>STARTING AT</span>
            <h2>${item.price}</h2>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default GigCard;
