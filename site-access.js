html.access-locked body > :not(#siteAccessGate) {
  visibility: hidden;
  pointer-events: none;
}

.site-access-gate[hidden] {
  display: none !important;
}

.site-access-gate {
  position: fixed;
  z-index: 10000;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 18px;
  background:
    linear-gradient(rgba(40, 85, 110, 0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(40, 85, 110, 0.08) 1px, transparent 1px),
    linear-gradient(180deg, #b7edfb, #eafcff 56%, #a4e4e8);
  background-size: 18px 18px, 18px 18px, auto;
  font-family: "Trebuchet MS", "Segoe UI", sans-serif;
}

.site-access-card {
  width: min(360px, 100%);
  padding: 24px;
  border: 4px solid #28556e;
  border-radius: 10px;
  background: #fffafd;
  box-shadow: 7px 7px 0 #28556e, 11px 11px 0 rgba(40, 85, 110, 0.2);
  text-align: center;
}

.site-access-card h1 {
  margin: 0 0 10px;
  color: #28556e;
  font-size: clamp(20px, 6vw, 25px);
}

.site-access-card p {
  margin: 0 0 17px;
  color: #638695;
  font-size: 13px;
  line-height: 1.5;
}

.site-access-card input {
  width: 100%;
  min-height: 50px;
  margin: 0 0 10px;
  padding: 10px 12px;
  border: 2px solid #a9dce5;
  border-radius: 7px;
  background: #f8feff;
  color: #28556e;
  font-size: 20px;
  letter-spacing: 0.25em;
  text-align: center;
}

.site-access-card input:focus-visible {
  outline: 3px solid #ef87b5;
  outline-offset: 2px;
}

.site-access-card button {
  width: 100%;
  min-height: 46px;
  border: 2px solid #28556e;
  border-radius: 7px;
  background: linear-gradient(#fff, #c9f5ec);
  box-shadow: 0 4px 0 #28556e;
  color: #28556e;
  font-size: 14px;
  font-weight: 900;
}

.site-access-card button:active {
  transform: translateY(3px);
  box-shadow: 0 1px 0 #28556e;
}

.site-access-error {
  min-height: 20px;
  margin: 12px 0 0 !important;
  color: #ba456c !important;
  font-weight: 900;
}
