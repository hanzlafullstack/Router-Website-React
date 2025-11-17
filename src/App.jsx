import React from "react";
import {
  Route,
  RouterProvider,
  createBrowserRouter,
  createRoutesFromElements,
} from "react-router-dom";

// Pages
import Navigation from "./pages/Navigation";
import Home from "./pages/Home";
import About from "./pages/About";
import { ContactLayout } from "./pages/Layouts/ContactLayout";
import Contact, { contactAction } from "./pages/Contact";
import CareerLayout from "./pages/Layouts/CareerLayout";
import Careers, { FetchCareers } from "./pages/Careers";
import FaqCareers from "./pages/FaqCareers";
import ApplyApplicationCareer from "./pages/ApplyApplicationCareer";
import CareerDetails, { FetchCareersDetails } from "./pages/CareerDetails";
import CareerErrorElement from "./pages/Layouts/CareerErrorElement";
import NotFound404 from "./pages/NotFound404";

const App = () => {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route to="/" element={<Navigation />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />

        {/* Contact Layout and their Childs */}
        <Route path="contact" element={<ContactLayout />}>
          <Route index action={contactAction} element={<Contact />} />
        </Route>
        <Route
          path="careers"
          element={<CareerLayout />}
          errorElement={<CareerErrorElement />}
        >
          <Route index element={<Careers />} loader={FetchCareers} />
          <Route
            path=":slug"
            element={<CareerDetails />}
            loader={FetchCareersDetails}
          />

          <Route path="FaqCareer" element={<FaqCareers />} />
          <Route path="Application" element={<ApplyApplicationCareer />} />
        </Route>
        <Route path="*" element={<NotFound404 />} />
      </Route>
    )
  );
  return <RouterProvider router={router}></RouterProvider>;
};

export default App;
