import React from "react";
import { BounceLoader } from "react-spinners";

const override = {
  display: "block",
  margin: "100px auto",
};

function Spinner({ loading }) {
  return <BounceLoader loading={loading} cssOverride={override} size={150} />;
}

export default Spinner;
