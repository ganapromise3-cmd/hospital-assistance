// const APP_ID = 'YOUR_APP_ID'; // Replace with your App ID
// const APP_KEY = 'YOUR_APP_KEY'; // Replace with your App Key

// async function analyzeSymptoms() {
//     const text = document.getElementById('symptomInput').value;
//     const age = document.getElementById('age').value;
//     const sex = document.getElementById('sex').value;
//     const list = document.getElementById('conditionList');
//     const resultsArea = document.getElementById('results');

//     if (!text) return alert("Please enter symptoms");

//     try {
//         // Step 1: Parse the natural language text into "Symptom IDs"
//         const parseRes = await fetch('https://api.infermedica.com/v3/parse', {
//             method: 'POST',
//             headers: {
//                 'App-Id': APP_ID,
//                 'App-Key': APP_KEY,
//                 'Content-Type': 'application/json'
//             },
//             body: JSON.stringify({ text: text })
//         });
//         const parseData = await parseRes.json();
        
//         // Prepare evidence from parsed symptoms
//         const evidence = parseData.mentions.map(m => ({
//             id: m.id,
//             choice_id: m.choice_id
//         }));

//         // Step 2: Get diagnosis based on evidence
//         const diagRes = await fetch('https://api.infermedica.com/v3/diagnosis', {
//             method: 'POST',
//             headers: {
//                 'App-Id': APP_ID,
//                 'App-Key': APP_KEY,
//                 'Content-Type': 'application/json'
//             },
//             body: JSON.stringify({
//                 sex: sex,
//                 age: { value: parseInt(age) },
//                 evidence: evidence
//             })
//         });
//         const diagData = await diagRes.json();

//         // Step 3: Display results
//         list.innerHTML = "";
//         diagData.conditions.forEach(cond => {
//             const li = document.createElement('li');
//             li.innerHTML = <strong>${cond.name}</strong>//(Probability: ${(cond.probability * 100).toFixed(1)}%`);
//             list.appendChild(li);
//         });

//         resultsArea.style.display = 'block';

//     } catch (error) {
//         console.error("Error fetching data:", error);
//         alert("Something went wrong. Check your API keys.");
//     }
// }