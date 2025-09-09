import { useState, useEffect } from "react";
import { useAuth } from "../context/Auth";
import axios from "axios";
import { Outlet, useNavigate } from "react-router-dom";
import Spinner from "../components/Spinner";

export default function PrivateRouter() {
  const [ok, setOk] = useState(false);
  const [auth] = useAuth(); 
  const navigate = useNavigate();

  useEffect(() => {
    const authCheck = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/v1/auth/user-auth", {
          headers: {
            Authorization: auth?.token, 
          },
        });
        if (res.data.ok) {
          setOk(true);
        } else {
          navigate("/login");
        }
      } catch (err) {
        navigate("/login");
      }
    };

    if (auth?.token) {
      authCheck();
    } else {
      navigate("/login");
    }
  }, [auth?.token, navigate]);

  return ok ? <Outlet /> : <Spinner />;
}