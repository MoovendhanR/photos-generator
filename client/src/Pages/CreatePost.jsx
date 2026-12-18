import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { preview } from '../assets';
import FormField from '../components/FormField';
import Loader from '../components/Loader';
import { getRandomPrompt } from '../utils/index';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://vendhan-photos-generator.onrender.com';

const CreatePost = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', prompt: '', photo: '' });
  const [generatingImg, setGeneratingImg] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleChange = (event) =>
    setForm({ ...form, [event.target.name]: event.target.value });

  const generateImage = async () => {
    if (!form.prompt.trim()) {
      setStatus({ type: 'error', message: 'Describe the image you want to create.' });
      return;
    }

    setGeneratingImg(true);
    setStatus({ type: '', message: '' });

    try {
      const response = await fetch(`${API_BASE_URL}/api/v1/vendhan`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: form.prompt }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to generate an image');
      }

      setForm({
        ...form,
        photo: `data:${data.mimeType || 'image/jpeg'};base64,${data.photo}`,
      });
    } catch (err) {
      setStatus({ type: 'error', message: err.message || 'Unable to generate an image' });
    } finally {
      setGeneratingImg(false);
    }
  };

  const handleSurpriseMe = () => {
    setForm({ ...form, prompt: getRandomPrompt(form.prompt) });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.prompt || !form.photo) {
      setStatus({ type: 'error', message: 'Generate an image before sharing it.' });
      return;
    }

    setLoading(true);
    setStatus({ type: '', message: '' });

    try {
      const response = await fetch(`${API_BASE_URL}/api/v1/post`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to share your image');
      }

      setStatus({ type: 'success', message: 'Your creation is now live.' });
      setTimeout(() => navigate('/'), 900);
    } catch (err) {
      setStatus({ type: 'error', message: err.message || 'Unable to share your image' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-[1440px] px-5 pb-20 pt-14 sm:px-8 sm:pt-20 lg:px-12 lg:pb-28">
      <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="mb-6 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.22em] text-[#d8ff3e]">
            <span className="h-px w-8 bg-[#d8ff3e]" />
            AI image studio
          </div>
          <h1 className="text-[clamp(3rem,6vw,5.75rem)] font-medium leading-[0.92] tracking-[-0.055em]">
            Bring your
            <span className="block font-serif italic text-[#d8ff3e]">vision to life.</span>
          </h1>
          <p className="mt-7 max-w-md text-base leading-7 text-white/55">
            Describe a scene, mood, or impossible idea. Our AI will turn your words into a one-of-a-kind image.
          </p>

          <div className="mt-10 grid max-w-md grid-cols-3 gap-3">
            {['Describe', 'Generate', 'Share'].map((step, index) => (
              <div key={step} className="border-t border-white/[0.12] pt-3">
                <span className="text-[10px] text-[#d8ff3e]">0{index + 1}</span>
                <p className="mt-2 text-xs text-white/55">{step}</p>
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="rounded-[2rem] border border-white/[0.09] bg-white/[0.035] p-5 shadow-[0_30px_100px_rgba(0,0,0,.35)] sm:p-8">
          <div className="grid gap-8 md:grid-cols-[0.78fr_1.22fr]">
            <div className="space-y-6">
              <FormField
                labelName="Your name"
                type="text"
                name="name"
                placeholder="How should we credit you?"
                value={form.name}
                handleChange={handleChange}
              />
              <FormField
                labelName="The prompt"
                type="text"
                name="prompt"
                placeholder="A cinematic portrait..."
                value={form.prompt}
                handleChange={handleChange}
                isSurpriseMe
                handleSurpriseMe={handleSurpriseMe}
                multiline
              />

              <button
                type="button"
                onClick={generateImage}
                disabled={generatingImg}
                className="flex h-12 w-full items-center justify-center gap-3 rounded-full bg-[#d8ff3e] px-5 text-sm font-semibold text-[#08090d] transition hover:bg-[#e5ff78] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {generatingImg ? (
                  <>
                    <Loader compact />
                    Creating your image
                  </>
                ) : (
                  'Generate image'
                )}
              </button>
            </div>

            <div className="relative min-h-[410px] overflow-hidden rounded-[1.5rem] border border-white/[0.09] bg-[#101116]">
              {form.photo ? (
                <img src={form.photo} alt={form.prompt} className="absolute inset-0 h-full w-full object-cover" />
              ) : (
                <div className="absolute inset-0 grid place-items-center">
                  <img src={preview} alt="Preview" className="h-32 w-32 opacity-20" />
                </div>
              )}
              {!form.photo && (
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="text-xs uppercase tracking-[0.16em] text-white/35">Your canvas</p>
                  <p className="mt-2 text-sm text-white/55">Your generated image will appear here.</p>
                </div>
              )}
              {generatingImg && (
                <div className="absolute inset-0 grid place-items-center bg-black/75 backdrop-blur-sm">
                  <Loader />
                </div>
              )}
            </div>
          </div>

          {status.message && (
            <p className={`mt-6 text-sm ${status.type === 'error' ? 'text-red-300' : 'text-[#d8ff3e]'}`}>
              {status.message}
            </p>
          )}

          <div className="mt-8 flex flex-col gap-4 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-sm text-xs leading-5 text-white/35">
              Share only images you have permission to publish. Your creation will appear in the public gallery.
            </p>
            <button
              type="submit"
              disabled={loading || !form.photo}
              className="h-12 rounded-full border border-white/15 px-7 text-sm font-semibold text-white transition hover:border-[#d8ff3e]/50 hover:text-[#d8ff3e] disabled:cursor-not-allowed disabled:opacity-35"
            >
              {loading ? 'Publishing...' : 'Share to gallery'}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default CreatePost;
