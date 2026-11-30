import { Component } from 'react';
import { Link } from 'react-router-dom';
export default class ErrorBoundary extends Component {
  state = {
    failed: false
  };
  static getDerivedStateFromError() {
    return {
      failed: true
    };
  }
  componentDidCatch(error, info) {
    console.error('Page failed to render', error, info);
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return <div role="alert" className="mx-auto max-w-lg px-6 py-24 text-center">
        <h1 className="text-2xl font-semibold">This page couldn’t load</h1>
        <p className="my-4 text-zinc-400">Try reloading the page. Your saved submissions are still available.</p>
        <div className="flex justify-center gap-4">
          <button className="rounded-md bg-orange-500 px-4 py-2 font-medium text-zinc-950" onClick={() => location.reload()}>Reload page</button>
          <Link className="rounded-md border border-zinc-700 px-4 py-2" to="/">Go home</Link>
        </div>
      </div>;
  }
}
