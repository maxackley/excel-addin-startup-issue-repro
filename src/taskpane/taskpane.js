// Initialize Office
Office.onReady(async (info) => {
    console.log('Office.js initialized');
    console.log('Host:', info.host);
    console.log('Platform:', info.platform);

		await Office.addin.setStartupBehavior(Office.StartupBehavior.load);
    
		document.getElementById("insert-communications-button").onclick = () => insertFunction('Communications');
		document.getElementById("insert-groceries-button").onclick = () => insertFunction('Groceries');
});

// Button 1 Click - Enable Button 2
async function button1Click(event) {
	try {
		console.log("Button 1 clicked");

		// Enable Button 2 using Office.ribbon.requestUpdate
		await Office.ribbon.requestUpdate({
			tabs: [
				{
					id: "ReproTab",
					groups: [
						{
							id: "ReproGroup",
							controls: [
								{
									id: "Button2",
									enabled: true,
								},
							],
						},
					],
				},
			],
		});

		console.log(
			"Button 2 has been enabled via Office.ribbon.requestUpdate"
		);
	} catch (error) {
		console.error("Error in button1Click:", error);
		console.error("Error details:", error.message, error.code);
	}

	event.completed();
}

// Button 2 Click - Just log that it was clicked
function button2Click(event) {
	try {
		console.log("Button 2 clicked");
		alert("Button 2 was clicked!");
	} catch (error) {
		console.error("Error in button2Click:", error);
	}

	event.completed();
}

function insertFunction(category) {
	try {
    generateCustomFunction(category);
  } catch (error) {
    console.error(error);
  }
}

function generateCustomFunction(selectedOption) {
  try {
    Excel.run(async (context) => {

      let range = context.workbook.getSelectedRange();

      range.values = [['=REPRO.GETDATA("' + selectedOption + '")']];
      range.format.autofitColumns();
      return context.sync();
    });
  } catch (error) {
    console.error(error);
  }
}

function add(first, second) {
  return first + second;
}

function getData(category) {
	if (category === "Communications") {
		return [["1/1/2017", "The Phone Company", "Communications", "$120"]];
	} else if (category === "Transportation") {
		return [["1/2/2017", "Northwind Electric Cars", "Transportation", "$142"]];
	} else if (category === "Groceries") {
		return [
			["1/5/2017", "Best For You Organics Company", "Groceries", "$27"],
			["1/15/2017", "Best For You Organics Company", "Groceries", "$97"],
		];
	} else {
		return [
			["1/1/2017", "The Phone Company", "Communications", "$120"],
			["1/2/2017", "Northwind Electric Cars", "Transportation", "$142"],
			["1/5/2017", "Best For You Organics Company", "Groceries", "$27"],
			["1/10/2017", "Coho Vineyard", "Restaurant", "$33"],
			["1/11/2017", "Bellows College", "Education", "$350"],
			["1/15/2017", "Trey Research", "Other", "$135"],
			["1/15/2017", "Best For You Organics Company", "Groceries", "$97"],
		];
	}
}

CustomFunctions.associate("GETDATA", getData);

// Make functions global for Office to call
// window.button1Click = button1Click;
// window.button2Click = button2Click;

Office.actions.associate("button1Click", button1Click);
Office.actions.associate("button2Click", button2Click);