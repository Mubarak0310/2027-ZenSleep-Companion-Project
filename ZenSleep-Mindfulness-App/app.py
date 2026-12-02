import streamlit as st

st.set_page_config(page_title="ZenSleep Companion", page_icon="🧘", layout="wide")

st.title("🧘 ZenSleep - Mindfulness & Circadian Sleep Optimizer")
st.markdown("### Interactive Breathing Pacer, Ambient Sound Generator, & Sleep Efficiency Tracker")

t1, t2 = st.tabs(["🧘 Zen Mindfulness & Breathing", "😴 Circadian Sleep Optimizer"])

with t1:
    st.header("Box Breathing Pacer (4-4-4-4 Technique)")
    st.info("Inhale (4s) ➔ Hold (4s) ➔ Exhale (4s) ➔ Hold (4s)")
    st.subheader("Ambient Soundscape Selection")
    st.selectbox("Soundscape Engine", ["Gentle Rain", "Ocean Waves", "Deep Forest", "Pink Noise"])

with t2:
    st.header("Sleep Efficiency & Debt Tracker")
    sleep_hrs = st.slider("Hours Slept Last Night", 3.0, 12.0, 7.5)
    st.metric("Sleep Efficiency Score", f"{int((sleep_hrs/8.0)*100)}%")
    if sleep_hrs < 7.0:
        st.warning("⚡ Accumulated Sleep Debt: 1.5 Hours. Recommended early bedtime tonight.")
