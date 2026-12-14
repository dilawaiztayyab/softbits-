
import rocketIcon from '../../assets/rocketIcon.png';
import codeIcon from '../../assets/codeIcon.png';
import heartIcon from '../../assets/heartIcon.png';
import shieldIcon from '../../assets/shieldIcon.png';
import successIcon from '../../assets/successIcon.png';
import padlockIcon from '../../assets/padlockIcon.png';


const approachData = [
  {
    id: 1,
    icon: rocketIcon,
    title: 'UX Driven Engineering',
    description:
      'Unlike other companies, we are a UX first development company. Projects are driven by designers and they make sure design and experiences translate to code.',
  },
  {
    id: 2,
    icon: codeIcon,
    title: 'Developing Shared Understanding',
    description:
      'Unlike other companies, we are a UX first development company. Projects are driven by designers and they make sure design and experiences translate to code.',
  },
  {
    id: 3,
    icon: heartIcon,
    title: 'Proven Experience and Expertise',
    description:
      'Unlike other companies, we are a UX first development company. Projects are driven by designers and they make sure design and experiences translate to code.',
  },
  {
    id: 4,
    icon: shieldIcon,
    title: 'Security & Intellectual Property (IP)',
    description:
      'Unlike other companies, we are a UX first development company. Projects are driven by designers and they make sure design and experiences translate to code.',
  },
  {
    id: 5,
    icon: successIcon,
    title: 'Code Reviews',
    description:
      'Unlike other companies, we are a UX first development company. Projects are driven by designers and they make sure design and experiences translate to code.',
  },
  {
    id: 6,
    icon: padlockIcon,
    title: 'Quality Assurance & Testing',
    description:
      'Unlike other companies, we are a UX first development company. Projects are driven by designers and they make sure design and experiences translate to code.',
  },
];

function DevelopmentApproach() {
  return (
    <div className="development">
      <p>Our design and</p>
      <h2>development approach</h2>

      <div className="approach">
        {approachData.map((item) => (
          <div className="approach-card" key={item.id}>
            <div className="icon">
              <img src={item.icon} alt={item.title} />
            </div>

            <div className="card-content">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DevelopmentApproach;
