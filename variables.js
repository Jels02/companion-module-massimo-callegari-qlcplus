module.exports = async (instance) => {
	let variableArray = []
	instance.qlcplusObj.functions.forEach((f) => {
		variableArray.push({ variableId: `Function${f.id}`, name: f.label })
	})

	instance.qlcplusObj.widgets.forEach((w) => {
		variableArray.push({ variableId: `Widget${w.id}`, name: w.label })
	})
	instance.setVariableDefinitions(variableArray)
	instance.qlcplusObj.functions.forEach((f) => {
		instance.setVariableValues({
			[`Function${f.id}`]: f.status ? f.status : 'Unknown',
		})
	})
	instance.qlcplusObj.widgets.forEach((w) => {
		instance.setVariableValues({
			[`Widget${w.id}`]: w.status ? w.status : 'Unknown',
		})
	})
}
