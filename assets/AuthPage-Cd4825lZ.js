import{n as e}from"./rolldown-runtime-jpDsebLB.js";import{st as t}from"./vendor-icons-BoplQ2gT.js";import{t as n}from"./vendor-react-CBKQvO3-.js";import{C as r,f as i}from"./vendor-firebase-DUQBY-tU.js";import{a,r as o,s,t as c}from"./index-Cg5-2-BZ.js";var l=e(t(),1),u=n();function d(){let{loginWithGoogle:e}=c(),t=a(),[n]=s(),[d,f]=(0,l.useState)(!1),[p,m]=(0,l.useState)(null),h=n.get(`admin`)===`true`?`admin`:`creator`,g=async()=>{try{f(!0),m(null);let n=await i(r(o,`users`,(await e(h)).uid));(n.exists()?n.data().role:`creator`)===`admin`?t(`/admin/overview`):t(`/creator/dashboard`)}catch(e){console.error(e),m(`Failed to sign in with Google. Please try again.`)}finally{f(!1)}};return(0,u.jsxs)(`div`,{className:`apple-auth-root`,children:[(0,u.jsx)(`style`,{children:`
        .apple-auth-root {
          min-height: 100vh;
          width: 100vw;
          background-color: #f5f5f7;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
          padding: 24px;
          overflow: hidden;
          position: relative;
        }
        .apple-card {
          width: 100%;
          max-width: 400px;
          background-color: #ffffff;
          border-radius: 20px;
          border: 1px solid rgba(0, 0, 0, 0.05);
          padding: 40px 32px;
          display: flex;
          flex-direction: column;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.03);
          position: relative;
          z-index: 10;
        }
        .auth-subtitle {
          font-size: 0.875rem;
          color: #86868b;
          text-align: center;
          margin-bottom: 24px;
          line-height: 1.4;
        }
        .apple-btn-primary {
          width: 100%;
          font-weight: 500;
          padding: 12px 24px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          transition: all 0.2s ease;
          font-size: 0.9rem;
          cursor: pointer;
          background-color: #0071e3;
          color: #ffffff;
          border: none;
          box-shadow: 0 2px 8px rgba(0, 113, 227, 0.15);
        }
        .apple-btn-primary:hover {
          background-color: #0077ed;
          box-shadow: 0 4px 12px rgba(0, 113, 227, 0.25);
        }
        .apple-btn-primary:disabled {
          opacity: 0.5;
          pointer-events: none;
        }
        .admin-form-group {
          width: 100%;
          margin-bottom: 16px;
          text-align: left;
        }
        .admin-label {
          display: block;
          font-size: 13px;
          font-weight: 600;
          color: #1d1d1f;
          margin-bottom: 6px;
        }
        .admin-input {
          width: 100%;
          padding: 12px 14px;
          border-radius: 10px;
          border: 1px solid #d2d2d7;
          background-color: #f5f5f7;
          font-size: 15px;
          outline: none;
          transition: all 0.15s ease;
          box-sizing: border-box;
        }
        .admin-input:focus {
          border-color: #0071e3;
          background-color: #ffffff;
          box-shadow: 0 0 0 3px rgba(0, 113, 227, 0.15);
        }
        .badge-admin-text {
          background-color: rgba(245, 158, 11, 0.08);
          color: #b45309;
          border: 1px solid rgba(245, 158, 11, 0.15);
          font-size: 11px;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: 6px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          display: inline-block;
          margin: 0 auto 16px auto;
        }
      `}),(0,u.jsxs)(`div`,{className:`apple-card animate-fade-in`,children:[(0,u.jsx)(`div`,{style:{textAlign:`center`,width:`100%`},children:(0,u.jsx)(`img`,{src:`/ChatbotLinkapplogo.svg`,alt:`ChatbotLink Logo`,style:{height:`56px`,width:`auto`,marginBottom:`16px`}})}),h===`admin`&&(0,u.jsx)(`div`,{style:{textAlign:`center`},children:(0,u.jsx)(`span`,{className:`badge-admin-text`,children:`Admin Console`})}),(0,u.jsx)(`p`,{className:`auth-subtitle`,children:h===`admin`?`Sign in to access your administrative tools.`:`Create Chatbots in one tap with the help of AI.`}),p&&(0,u.jsx)(`div`,{className:`w-full bg-red-50 border border-red-200 text-red-700 p-3.5 rounded-lg text-xs font-semibold mb-4 text-center`,children:p}),h===`admin`?(0,u.jsxs)(`div`,{style:{width:`100%`,display:`flex`,flexDirection:`column`,gap:`16px`},children:[(0,u.jsx)(`button`,{onClick:g,disabled:d,className:`apple-btn-primary`,children:d?(0,u.jsx)(`div`,{className:`w-5 h-5 border-2 rounded-full animate-spin border-white border-t-transparent`}):(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(`img`,{src:`https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg`,alt:`Google`,className:`w-4 h-4 bg-white rounded-full p-0.5`}),`Sign In with Google`]})}),(0,u.jsx)(`button`,{type:`button`,onClick:()=>{t(`/auth`),m(null)},style:{background:`none`,border:`none`,color:`#86868b`,fontSize:`13px`,fontWeight:500,marginTop:`12px`,cursor:`pointer`,textAlign:`center`,width:`100%`},children:`Go back to Creator Sign In`})]}):(0,u.jsx)(`div`,{style:{width:`100%`,display:`flex`,flexDirection:`column`,gap:`16px`},children:(0,u.jsx)(`button`,{onClick:g,disabled:d,className:`apple-btn-primary`,children:d?(0,u.jsx)(`div`,{className:`w-5 h-5 border-2 rounded-full animate-spin border-white border-t-transparent`}):(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(`img`,{src:`https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg`,alt:`Google`,className:`w-4 h-4 bg-white rounded-full p-0.5`}),`Sign In with Google`]})})})]})]})}export{d as default};