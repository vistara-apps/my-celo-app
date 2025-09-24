import { ThemeToggle } from '../../components/ThemeToggle';

export default function ThemePreview() {
  return (
    <main className="min-h-screen bg-bg p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-fg">Theme Preview</h1>
          <ThemeToggle />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Color Palette */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-fg">Color Palette</h2>
            <div className="space-y-2">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-bg border border-border"></div>
                <span className="text-fg">Background</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-fg border border-border"></div>
                <span className="text-fg">Foreground</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-accent border border-border"></div>
                <span className="text-fg">Accent</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-muted border border-border"></div>
                <span className="text-fg">Muted</span>
              </div>
            </div>
          </div>

          {/* Typography */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-fg">Typography</h2>
            <div className="space-y-2">
              <h1 className="text-3xl font-bold text-fg">Heading 1</h1>
              <h2 className="text-2xl font-semibold text-fg">Heading 2</h2>
              <h3 className="text-xl font-medium text-fg">Heading 3</h3>
              <p className="text-fg">Regular paragraph text</p>
              <p className="text-muted">Muted text</p>
              <p className="text-accent">Accent text</p>
            </div>
          </div>

          {/* Buttons */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-fg">Buttons</h2>
            <div className="flex flex-wrap gap-4">
              <button className="px-4 py-2 bg-accent text-bg border border-border hover:bg-accent-hover transition-all duration-200">
                Primary Button
              </button>
              <button className="px-4 py-2 bg-bg text-fg border border-border hover:bg-accent hover:text-bg transition-all duration-200">
                Secondary Button
              </button>
              <button className="px-4 py-2 bg-bg text-muted border border-muted hover:text-fg hover:border-border transition-all duration-200">
                Muted Button
              </button>
            </div>
          </div>

          {/* Cards */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-fg">Cards</h2>
            <div className="p-6 bg-bg border border-border">
              <h3 className="text-lg font-semibold text-fg mb-2">Card Title</h3>
              <p className="text-muted mb-4">This is a sample card with some content to demonstrate the theme styling.</p>
              <button className="px-4 py-2 bg-accent text-bg hover:bg-accent-hover transition-all duration-200">
                Action
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 p-4 border border-border">
          <h3 className="text-lg font-semibold text-fg mb-2">Theme Information</h3>
          <p className="text-muted">
            This preview shows how the current theme affects various UI elements. 
            Use the theme toggle to switch between CELO and Default themes.
          </p>
        </div>
      </div>
    </main>
  );
}
