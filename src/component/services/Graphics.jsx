import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLightbulb, faRocket, faComments } from "@fortawesome/free-solid-svg-icons";
import "./Graphics.css";
import Button from 'react-bootstrap/Button';
import ServicesImg2 from '../../assets/services/ServicesImg2.png';

const Graphics = () => {
  const features = [
    {
      icon: faLightbulb,
      title: "Creative",
      description:
        "To effectively reach the target audience, we offer quality graphic design services that are highly imaginative to please the unique aesthetics of the target audience."
    },
    {
      icon: faRocket,
      title: "Innovative",
      description:
        "Innovation is a key factor to beat the competition in the crowded digital market. We make sure that our designs serve the purpose!"
    },
    {
      icon: faComments,
      title: "Communicative",
      description:
        "Our distinctive graphics creations serve as a complete package that communicate your brand message in the industry effectively."
    }
  ];

  return (
    <section className="features-section my-3">
      <div className="container-fluid">

        <div className="row">
          <div className="col-12 text-center mb-5">
            <h2 className="section-heading">Graphics that <br /> Stands Out!</h2>
          </div>
        </div>

        <div className="row justify-content-center g-4">
          {features.map((feature, index) => (
            <div className="col-12 col-md-6 col-lg-4" key={index}>
              <div className="feature-card">
                <div className="feature-icon">
                  <FontAwesomeIcon icon={feature.icon} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="row align-items-center pt-4 g-4">
          <div className="col-12 col-lg-8">
            <div className="graphics-content">
              <h3 className="fw-bold">Can’t Get the Graphics that Speaks for your Brand!<br />
             <span style={{ color: "green" }}>You are not alone!</span> <br />
<span style={{ color: "#005994" }}>Softbits is here to help!</span>

              </h3>

              <Button
                className='text-white mt-3'
                style={{ backgroundColor: '#005994', borderColor: '#005994' }}
              >Contact Us Now
              </Button>
            </div>
          </div>

          <div className="col-12 col-lg-4 text-center">
            <img
              src={ServicesImg2}
              alt="Graphic Design"
              className="img-fluid rounded"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Graphics;
