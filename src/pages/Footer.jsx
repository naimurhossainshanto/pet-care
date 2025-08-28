import { FaFacebook } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaReddit } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <div>
      <div className="firstpart">
        <h1>pet care</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus
          facere nisi at maxime est velit sapiente.
        </p>
        <div className="icons">
          <div>
            <FaFacebook />
          </div>
          <div>
            <FaXTwitter />
          </div>
          <div>
            <FaReddit />
          </div>
          <div>
            <FaLinkedin />
          </div>
        </div>
      </div>

      <div className="secendpart">
        <div>about</div>
        <div>
          <span>History</span>
          <span>our team</span>
          <span>Brand Guidelines</span>
          <span>Teams & conditions</span>
          <span>Privacy & Policy</span>
        </div>
      </div>

      <div className="thirdpart">
        <div>services</div>
        <div>
          <span>How to order</span>
          <span>order product</span>
          <span>prder status</span>
          <span>promo</span>
          <span>payment Gatway</span>
        </div>
      </div>

      <div className="fourthpart">
        <div>Others</div>
        <div>
          <span>Contact us</span>
          <span>help</span>
          <span>privacy</span>
        </div>
      </div>
    </div>
  );
};

export default Footer;
