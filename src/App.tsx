/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Pillars from './components/Pillars';
import Etwinning from './components/Etwinning';
import Aula from './components/Aula';
import Footer from './components/Footer';

export default function App() {
  return (
    <main className="bg-slate-50 min-h-screen">
      <Navbar />
      <Hero />
      <Pillars />
      <Etwinning />
      <Aula />
      <Footer />
    </main>
  );
}
