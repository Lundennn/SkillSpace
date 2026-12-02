import schoolInactive from '../../assets/workspace/f65bf.svg';
import studentActive from '../../assets/workspace/b3df7.svg';
import arrow from '../../assets/workspace/524c8.svg';
import edit from '../../assets/workspace/6c2ae.svg';
import check from '../../assets/workspace/3410a.svg';
import location from '../../assets/workspace/f91a7.svg';
import darkArrow from '../../assets/workspace/e74b6.svg';
import ratingLevel from '../../assets/workspace/rating-level.svg';
import portfolioArrow from '../../assets/workspace/portfolio-arrow.svg';
import upload from '../../assets/workspace/upload.svg';
import school from '../../assets/workspace/b3c05.svg';
import student from '../../assets/workspace/10f2a.svg';
import back from '../../assets/workspace/65674.svg';
import development from '../../assets/interests/development.svg';
import developmentSelected from '../../assets/interests/development-selected.svg';
import analytics from '../../assets/interests/analytics.svg';
import security from '../../assets/interests/security.svg';
import design from '../../assets/interests/design.svg';
import management from '../../assets/interests/management.svg';
import managementSelected from '../../assets/interests/management-selected.svg';
import science from '../../assets/interests/science.svg';

const icons = {
  arrow, edit, check, location, darkArrow, ratingLevel, portfolioArrow, upload, school, schoolInactive, student, studentActive, back,
  development, developmentSelected, analytics, security, design, management, managementSelected, science,
};

export function DesignIcon({ name }) {
  return <img className="design-icon" src={icons[name]} alt="" aria-hidden="true" />;
}
