// import { useQuery } from "@tanstack/react-query";
// import React from "react";
// import newRequest from "../../../../api/utils/newRequest";
// import "./Review.scss";
// const Review = ({ review }) => {
//   const { isLoading, error, data } = useQuery(
//     {
//       queryKey: [review.userId],
//       queryFn: () =>
//         newRequest.get(`/users/${review.userId}`).then((res) => {
//           return res.data;
//         }),
//     },
//   );


//   return (
//     <div className="review">
//       {isLoading ? (
//         "loading"
//       ) : error ? (
//         "error"
//       ) : (
//         <div className="user">
//           <img className="pp" src={data.img || "/img/noavatar.jpg"} alt="" />
//           <div className="info">
//             <span>{data.username}</span>
//             <div className="country">
//               <span>{data.country}</span>
//             </div>
//           </div>
//         </div>
//       )}
//       <div className="stars">
//         {Array(review.star)
//           .fill()
//           .map((item, i) => (
//             <img src="/img/star.png" alt="" key={i} />
//           ))}
//         <span>{review.star}</span>
//       </div>
//       <p>{review.desc}</p>
//       <div className="helpful">
//         <span>Helpful?</span>
//         <img src="/img/like.png" alt="" />
//         <span>Yes</span>
//         <img src="/img/dislike.png" alt="" />
//         <span>No</span>
//       </div>   
//     </div>
//   );
// };

// export default Review;
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import React from "react";
import newRequest from "../../../../api/utils/newRequest";
import Review from "../review/Review";
import "./Review.scss";

const Reviews = ({ gigId }) => {
  const queryClient = useQueryClient();

  const { isLoading, error, data } = useQuery({
    queryKey: ["reviews", gigId],
    queryFn: () =>
      newRequest.get(`/reviews/${gigId}`).then((res) => res.data),
  });

  const mutation = useMutation({
    mutationFn: (review) => newRequest.post("/reviews", review),
    onSuccess: () => {
      queryClient.invalidateQueries(["reviews", gigId]);
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const desc = e.target[0].value;
    const star = parseInt(e.target[1].value);
    mutation.mutate({ gigId, desc, star });
    e.target.reset(); // clear the form after submit
  };

  return (
    <div className="reviews">
      <h2>Reviews</h2>
      {isLoading
        ? "Loading..."
        : error
        ? "Something went wrong!"
        : data.map((review) => <Review key={review._id} review={review} />)}

      <div className="add">
        <h3>Add a review</h3>
        <form className="addForm" onSubmit={handleSubmit}>
          <input type="text" placeholder="Write your opinion" required />
          <select required>
            <option value="">Rate</option>
            {[1, 2, 3, 4, 5].map((val) => (
              <option key={val} value={val}>
                {val}
              </option>
            ))}
          </select>
          <button type="submit">Send</button>
        </form>
      </div>
    </div>
  );
};

export default Reviews;
