
import React from 'react';
import { Button } from 'react-bootstrap';
import { format } from 'date-fns';

interface HeaderProps {
  currentDate: Date;
  onPrevMonth: () => void;
  onNextMonth: () => void;
}

const Header: React.FC<HeaderProps> = ({
  currentDate,
  onPrevMonth,
  onNextMonth
}) => {
  return (
    <div className="header">
      <div className="d-flex align-items-center">
        <Button variant="outline-secondary" onClick={onPrevMonth}>&lt;</Button>
        <h3 className="mx-3 mb-0">{format(currentDate, 'MMMM yyyy')}</h3>
        <Button variant="outline-secondary" onClick={onNextMonth}>&gt;</Button>
      </div>
    </div>
  );
};

export default Header;