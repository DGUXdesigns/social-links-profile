import Button from '../Button/Button';
import avatar from '../../assets/avatar-jessica.jpeg';

export default function ProfileCard() {
  return (
    <div className="profile-card">
      <img className="avatar" src={avatar} alt="Jessica avatar" />
      <div>
        <h1>Jessica Randall</h1>
        <p className="text-bold">London, United Kingdom</p>
      </div>
      <p className="text-regular">"Front-end developer and avid reader."</p>
      <div className="button-grid">
        <Button label="Github" />
        <Button label="FrontendMentor" />
        <Button label="LinkedIn" />
        <Button label="Twitter" />
        <Button label="Instagram" />
      </div>
    </div>
  );
}
