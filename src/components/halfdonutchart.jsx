import "./halfdonutchart.css";
import React, { useState } from "react";
import Chart from "react-apexcharts";


const crpData = [
    {
        value: "5",
        label: "Profiling",
        tip: "Pending",
        width: "7%",
        color: "#5e2ed3",
    },
    {
        value: "10",
        label: "Pending Confirmation from BTQA",
        tip: "Pending Confirmation from BTQA",
        width: "10%",
        color: "#6f4be7",
    },
    {
        value: "7.5",
        label: "Pending Confirmation from SO",
        tip: "Pending Confirmation from SO",
        width: "8%",
        color: "#5ec6e7",
    },
    {
        value: "5%",
        label: "Requirements",
        tip: "Requirements",
        width: "7%",
        color: "#5ed3c6",
    },
    {
        value: "15%",
        label: "Pending Approval from BTQA",
        tip: "Pending Approval from BTQA",
        width: "13%",
        color: "#5e7be7",
    },
    {
        value: "17.5%",
        label: "Pending Approval from SO",
        tip: "Pending Approval from SO",
        width: "15%",
        color: "#3e4be7",
    },
    {
        value: "20%",
        label: "Approved",
        tip: "Approved",
        width: "20%",
        color: "#4e6be7",
    },
    {
        value: "20%",
        label: "Archived",
        tip: "Archived",
        width: "20%",
        color: "#8fa7f7",
    },
];


export const Halfdonutchart = () => {
    const topCards = [{
        title: 'Chart One',
        series: [23, 2],
        options: {
            chart: {
                type: 'donut',
            },
            tooltip: {
                enabled: false // This line disables the tooltip
            },
            colors: ['#83DE77', '#FFE62B'],
            dataLabels: {
                enabled: true,
                formatter: function (value, { seriesIndex, dataPointIndex, w }) {
                    return w.config.series[seriesIndex]; // Or format as needed
                }
            },
            plotOptions: {
                pie: {
                    startAngle: -90,
                    endAngle: 90,
                    offsetY: 10,
                    expandOnClick: false
                },
                donut: {
                    labels: {
                        show: false,
                        name: {
                            show: false
                        },
                        value: {
                            show: false
                        }
                    }
                },
            },
            grid: {
                padding: {
                    bottom: -100
                }
            },
            responsive: [{
                breakpoint: 480,
                options: {
                    chart: {
                        width: 200
                    },
                    legend: {
                        position: 'bottom'
                    }
                }
            }]
        },
    }, {
        series: [35, 15],
        title: 'Chart 2',
        options: {
            chart: {
                type: 'donut',
            },
            tooltip: {
                enabled: false // This line disables the tooltip
            },
            colors: ['#83DE77', '#FFE62B'],
            dataLabels: {
                enabled: true,
                formatter: function (value, { seriesIndex, dataPointIndex, w }) {
                    return w.config.series[seriesIndex]; // Or format as needed
                }
            },
            plotOptions: {
                pie: {
                    startAngle: -90,
                    endAngle: 90,
                    offsetY: 10,
                    expandOnClick: false
                },
                donut: {
                    labels: {
                        show: false,
                        name: {
                            show: false
                        },
                        value: {
                            show: false
                        }
                    }
                },
            },
            grid: {
                padding: {
                    bottom: -100
                }
            },
            responsive: [{
                breakpoint: 480,
                options: {
                    chart: {
                        width: 200
                    },
                    legend: {
                        position: 'bottom'
                    }
                }
            }]
        },
    }];

    let percent1 = 0
    let total = 0;
    topCards.forEach((ele, i) => {
        percent1 = 0;
        total = 0;
        total = Number(ele.series[0] + ele.series[1]);
        percent1 = (Number(ele.series[0] / total) * 100) + '%';
        const newPropsObj = {
            percent: percent1,
            total: total
        };
        Object.assign(topCards[i], newPropsObj);
    });


    return <>

        <div className="maindiv">
            <p className="pclassone">Hello Half Donut</p>
            <div className="cards-con">

                {topCards.map((ele, i) => {
                    return <div className="card card-one" id={`${'cardone' + i}`} key={i}>
                        <div className="title-class">{ele.title}</div>
                        <div className="card-label-percent">{ele.percent}</div>
                        <div className="cl card-label-last"><span className="boldlast">{ele.total}</span><br /><span className="boldlast1">Total</span></div>
                        <div className="chart-own">
                            <div id={`${'id' + i}`}>
                                <Chart options={ele.options} series={ele.series} type="donut" width={380} />
                            </div>
                        </div>
                    </div >
                })}
            </div>
        </div>
    </>;
};
