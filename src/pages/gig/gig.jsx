import React from "react";
import "./gig.scss";
import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import newRequest from "../../../../api/utils/newRequest";
import Reviews from "../../components/reviews/Reviews";

function Gig() {
  const { id } = useParams();

  const {
    isLoading,
    error,
    data
  } = useQuery({
    queryKey: ["gig", id],
    queryFn: () =>
      newRequest.get(`/gig/single/${id}`).then((res) => res.data),
  });

  const {
    isLoading: isLoadingUser,
    error: errorUser,
    data: dataUser,
  } = useQuery({
    queryKey: ["user", data?.userId],
    queryFn: () =>
      newRequest.get(`/users/${data.userId}`).then((res) => res.data),
    enabled: !!data?.userId, // ensures user query only runs when gig data is available
  });

  if (isLoading) return <div>Loading gig...</div>;
  if (error) return <div>Something went wrong while fetching the gig.</div>;

  return (
    <div className="gig">
      <div className="container">
        <div className="left">
          <span className="breadcrumbs">
            Fiverr {" > "} Graphics & Design {" > "}
          </span>
          <h1>{data.title}</h1>

          {isLoadingUser ? (
            "Loading seller..."
          ) : errorUser ? (
            "Something went wrong with seller info."
          ) : (
            <div className="user">
              <img
                className="pp"
                src={dataUser.img || "/img/noavatar.jpg"}
                alt="User"
              />
              <span>{dataUser.username}</span>
              {!isNaN(data.totalStars / data.starNumber) && (
                <div className="stars">
                  {Array(Math.round(data.totalStars / data.starNumber))
                    .fill()
                    .map((_, i) => (
                      <img src="/img/star.png" alt="" key={i} />
                    ))}
                  <span>
                    {Math.round(data.totalStars / data.starNumber)}
                  </span>
                </div>
              )}
            </div>
          )}

          <div className="images">
            {data.images?.map((img, i) => (
              <img key={i} src={img} alt={`Gig visual ${i}`} />
            ))}
          </div>

          <h2>About This Gig</h2>
          <p>{data.desc}</p>

          {dataUser && (
            <div className="seller">
              <h2>About The Seller</h2>
              <div className="user">
                <img src={dataUser.img || "/img/noavatar.jpg"} alt="" />
                <div className="info">
                  <span>{dataUser.username}</span>
                  {!isNaN(data.totalStars / data.starNumber) && (
                    <div className="stars">
                      {Array(Math.round(data.totalStars / data.starNumber))
                        .fill()
                        .map((_, i) => (
                          <img src="/img/star.png" alt="" key={i} />
                        ))}
                      <span>
                        {Math.round(data.totalStars / data.starNumber)}
                      </span>
                    </div>
                  )}
                  <button>Contact Me</button>
                </div>
              </div>
              <div className="box">
                <div className="items">
                  <div className="item">
                    <span className="title">From</span>
                    <span className="desc">{dataUser.country || "Unknown"}</span>
                  </div>
                  <div className="item">
                    <span className="title">Member since</span>
                    <span className="desc">Aug 2022</span>
                  </div>
                  <div className="item">
                    <span className="title">Avg. response time</span>
                    <span className="desc">4 hours</span>
                  </div>
                  <div className="item">
                    <span className="title">Last delivery</span>
                    <span className="desc">1 day</span>
                  </div>
                  <div className="item">
                    <span className="title">Languages</span>
                    <span className="desc">English</span>
                  </div>
                </div>
                <hr />
                <p>{dataUser.desc || "No description available."}</p>
              </div>
            </div>
          )}

          <Reviews gigId={id}/>
        </div>

        <div className="right">
          <div className="price">
            <h3>{data.shortTitle}</h3>
            <h2>${data.price}</h2>
          </div>
          <p>{data.shortDesc}</p>
          <div className="details">
            <div className="item">
              <img src="/img/clock.png" alt="" />
              <span>{data.deliveryDate} Days Delivery</span>
            </div>
            <div className="item">
              <img src="/img/recycle.png" alt="" />
              <span>{data.revisionNumber} Revisions</span>
            </div>
          </div>
          <div className="features">
            {data.features?.map((feature, i) => (
              <div className="item" key={i}>
                <img src="/img/greencheck.png" alt="" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
          <Link to={`/Pay/${id}`}>
            <button>Continue</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Gig;
