import React, { useRef, useEffect } from 'react';
import AppointmentForm from './AppointmentForm';

const AppointmentPage = () => {
  const formRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <AppointmentForm formRef={formRef} />
    </>
  );
};

export default AppointmentPage;
