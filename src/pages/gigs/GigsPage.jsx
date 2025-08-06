// import React, { useEffect, useState } from 'react';
// import { useLocation } from 'react-router-dom';
// import "./gigs.scss";
// import GigCard from '../../components/gigCard/GigCard';
// import { useQuery } from '@tanstack/react-query';
// import newRequest from '../../../../api/utils/newRequest';

// function GigsPage() {
//   const [sort, setSort] = useState("sales");
//   const [open, setOpen] = useState(false);
//   const [min, setMin] = useState("");
//   const [max, setMax] = useState("");
//   const { search } = useLocation();

//   const { isLoading, error, data, refetch } = useQuery({
//     queryKey: ["gigs", search, min, max, sort],
//     queryFn: () =>
//       newRequest
//         .get(`/gigs${search}&min=${min}&max=${max}&sort=${sort}`)
//         .then((res) => res.data),
//   });

//   const reSort = (type) => {
//     setSort(type);
//     setOpen(false);
//   };

//   const apply = () => {
//     refetch();
//   };

//   return (
//     <div className="gigs">
//       <div className="container">
//         <span className="breadcrumbs">Liverr {">"} Graphics & Design {">"}</span>
//         <h1>AI Artists</h1>
//         <p>Explore the boundaries of art and technology with Liverr's AI artists</p>

//         <div className="menu">
//           <div className="left">
//             <span>Budget</span>
//             <input
//               type="number"
//               placeholder="min"
//               value={min}
//               onChange={(e) => setMin(e.target.value)}
//             />
//             <input
//               type="number"
//               placeholder="max"
//               value={max}
//               onChange={(e) => setMax(e.target.value)}
//             />
//             <button onClick={apply}>Apply</button>
//           </div>

//           <div className="right">
//             <span className="sortBy">Sort by</span>
//             <span className="sortType">{sort === "sales" ? "Best Selling" : "Newest"}</span>
//             <img
//               src="/img/down.png"
//               alt="dropdown"
//               onClick={() => setOpen(!open)}
//             />
//             {open && (
//               <div className="rightMenu">
//                 {sort !== "sales" && (
//                   <span onClick={() => reSort("sales")}>Best Selling</span>
//                 )}
//                 {sort !== "createdAt" && (
//                   <span onClick={() => reSort("createdAt")}>Newest</span>
//                 )}
//               </div>
//             )}
//           </div>
//         </div>

//         <div className="cards">
//           {isLoading
//             ? "Loading..."
//             : error
//             ? "Something went wrong!"
//             : data?.map((gig) => <GigCard key={gig._id} item={gig} />)}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default GigsPage;
import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import "./gigs.scss";
import GigCard from '../../components/gigCard/GigCard';
import { useQuery } from '@tanstack/react-query';
import newRequest from '../../../../api/utils/newRequest';

function GigsPage() {
  const [sort, setSort] = useState("sales");
  const [open, setOpen] = useState(false);
  const [min, setMin] = useState("");
  const [max, setMax] = useState("");
  const { search } = useLocation();

  const { isLoading, error, data, refetch } = useQuery({
    queryKey: ["gigs", search, min, max, sort],
    // queryFn: () => {
    //   const params = new URLSearchParams(search);
    //   if (min) params.set("min", min);
    //   if (max) params.set("max", max);
    //   if (sort) params.set("sort", sort);

    //   return newRequest
    //     .get(`/gigs?${params.toString()}`)
    //     .then((res) => res.data);
    // },
    queryFn: () => {
  const params = new URLSearchParams(search);
  if (min) params.set("min", min);
  if (max) params.set("max", max);
  if (sort) params.set("sort", sort);

  const queryString = params.toString();
  const url = queryString ? `/gigs?${queryString}` : `/gigs`;

  return newRequest.get(url).then((res) => res.data);
}

  });

  const reSort = (type) => {
    setSort(type);
    setOpen(false);
  };

  const apply = () => {
    refetch();
  };

  return (
    <div className="gigs">
      <div className="container">
        <span className="breadcrumbs">Liverr {">"} Graphics & Design {">"}</span>
        <h1>AI Artists</h1>
        <p>Explore the boundaries of art and technology with Liverr's AI artists</p>

        <div className="menu">
          <div className="left">
            <span>Budget</span>
            <input
              type="number"
              placeholder="min"
              value={min}
              onChange={(e) => setMin(e.target.value)}
            />
            <input
              type="number"
              placeholder="max"
              value={max}
              onChange={(e) => setMax(e.target.value)}
            />
            <button onClick={apply}>Apply</button>
          </div>

          <div className="right">
            <span className="sortBy">Sort by</span>
            <span className="sortType">{sort === "sales" ? "Best Selling" : "Newest"}</span>
            <img
              src="/img/down.png"
              alt="dropdown"
              onClick={() => setOpen(!open)}
            />
            {open && (
              <div className="rightMenu">
                {sort !== "sales" && (
                  <span onClick={() => reSort("sales")}>Best Selling</span>
                )}
                {sort !== "createdAt" && (
                  <span onClick={() => reSort("createdAt")}>Newest</span>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="cards">
          {isLoading
            ? "Loading..."
            : error
            ? "Something went wrong!"
            : data?.map((gig) => <GigCard key={gig._id} item={gig} />)}
        </div>
      </div>
    </div>
  );
}

export default GigsPage;
