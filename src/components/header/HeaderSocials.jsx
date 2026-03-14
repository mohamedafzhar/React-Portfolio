import React from 'react'
import { BsLinkedin } from "react-icons/bs";
import { FaGithub } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";

const HeaderSocials = () => {
  return (
    <div className="header__socials">
        <a href="https://www.linkedin.com/in/amafzhar/" target="_blank"><BsLinkedin /></a>
        <a href="https://github.com/mohamedafzhar/Projects" target="_blank"><FaGithub /></a>
        <a href="https://www.facebook.com/profile.php?id=100070154416192" target="_blank"><FaFacebook /></a>
    </div>
  )
}

export default HeaderSocials