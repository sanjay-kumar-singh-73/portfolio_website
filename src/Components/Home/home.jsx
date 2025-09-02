import React from 'react'
import './home.css'

// icon
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa6";
import { FiTwitter } from "react-icons/fi";

// image
import Img from '../../Components/assets/Sanjay.jpg';

function home() {
  return (
    <>
      <div className="home">
        <div className="home-content">
          <h2>Hello,It's Me</h2>
          <h1>Sanjay Singh Chauhan</h1>
          <h4>And I'm a Full Stack Developer</h4>
          <p>I'm a full stack developer Lorem ipsum dolor sit am delectus, voluptates beatae dolor voluptatum aliquam accusantium eos earum nam illum odit magnam nobis eaque iste quas repellat numquam! Ab.</p>
          <div className="social-icon">
            <li><FaFacebookF /></li>
            <li><FaInstagram /></li>
            <li><FaWhatsapp /></li>
            <li><FiTwitter /></li>
          </div>
          <button id="btn" className='btn'>More About Me.</button>
        </div>
        <div className="home-image">
        <img src={Img} alt="Sanjay Singh Chauhan" />
        </div>
      </div>
    </>
  )
}

export default home
