import logo from './assets/logo.svg';
import './App.css'

export default function App() {
  return (
    <>
      <div className="flex min-h-screen items-center justify-center bg-background p-4 transition-colors duration-300">
        <a href="https://theulabel.com" target="_blank">
          <img src={logo} className="the-u-label-logo" alt="The U Label logo" />
        </a>
      </div>
    </>
  )
}
