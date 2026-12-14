// React is untyped in this project; keep the import until its type package is added.
// @ts-expect-error React has no declaration file in the current setup.
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import OurShows from './pages/OurShows';
import AboutUs from './pages/AboutUs';
import OnShowSearch from './pages/OnShowSearch';
import ListenLiveSustain from './pages/ListenLiveSustain';
import ListenLiveShow from './pages/ListenLiveShow';
import ListenLive from './pages/ListenLive';
import Articles from './pages/Articles';
import Show from './components/Show';
import Episode from './components/Episode';
import Article from './components/Article';
import { PlayerProvider } from './components/PlayerContext';
import PersistentPlayer from './components/PersistentPlayer';

function App() {
  return React.createElement(
    PlayerProvider,
    null,
    React.createElement(
      BrowserRouter,
      null,
      React.createElement(
        React.Fragment,
        null,
        React.createElement(
          Routes,
          null,
          React.createElement(Route, {
            path: '/',
            element: React.createElement(HomePage),
          }),
          React.createElement(Route, {
            path: '/HomePageWeb',
            element: React.createElement(HomePage),
          }),
          React.createElement(Route, {
            path: '/about',
            element: React.createElement(AboutUs),
          }),
          React.createElement(Route, {
            path: '/about-us',
            element: React.createElement(AboutUs),
          }),
          React.createElement(Route, {
            path: '/shows',
            element: React.createElement(OurShows),
          }),
          React.createElement(Route, {
            path: '/our-shows',
            element: React.createElement(OurShows),
          }),
          React.createElement(Route, {
            path: '/articles',
            element: React.createElement(Articles),
          }),
          React.createElement(Route, {
            path: '/on-show-search',
            element: React.createElement(OnShowSearch),
          }),
          React.createElement(Route, {
            path: '/shows/:slug',
            element: React.createElement(Show),
          }),
          React.createElement(Route, {
            path: '/episode/:title',
            element: React.createElement(Episode),
          }),
          React.createElement(Route, {
            path: '/articles/:slug',
            element: React.createElement(Article),
          }),
          React.createElement(Route, {
            path: '/listen-live',
            element: React.createElement(ListenLive),
          }),
          React.createElement(Route, {
            path: '/listen-live/sustain',
            element: React.createElement(ListenLiveSustain),
          }),
          React.createElement(Route, {
            path: '/listen-live/show',
            element: React.createElement(ListenLiveShow),
          }),
        ),
        React.createElement(PersistentPlayer),
      ),
    ),
  );
}
export default App;