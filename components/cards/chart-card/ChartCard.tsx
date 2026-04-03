"use client";
import {
  Card,
  CardContent,
  Typography,
  SxProps,
  useTheme,
} from "@mui/material";
import { chartCardStyles } from "./ChartCard.styles";
import { ReactApexChart } from "@root/components";

interface Props {
  title: string;
  content?: string;
  type?: "default" | "info" | "success" | "warning" | "error";
  sx?: SxProps;
}

const ChartCard: React.FC<Props> = ({ title, content, type, sx }: Props) => {
  const theme = useTheme();
  const colorMap = {
    default: "neutral.500",
    success: "success.500",
    info: "info.500",
    warning: "warning.500",
    error: "error.500",
  };
  const resolvedColors = colorMap[type || "default"];
  const chartData = {
    series: [
      {
        name: "",
        data: [60, 163, 95, 151, 99, 62, 69, 191, 198],
      },
    ],
    options: {
      chart: {
        type: "area",
        toolbar: {
          show: false,
        },
      },
      colors: [resolvedColors],
      dataLabels: {
        enabled: false,
      },
      stroke: {
        curve: "straight",
        width: 1,
      },
      markers: {
        size: 1,
        colors: [resolvedColors],
        strokeColors: resolvedColors,
        strokeWidth: 1,
        hover: {
          size: 7,
        },
      },
      xaxis: {
        labels: {
          show: false,
        },
        axisBorder: {
          show: false,
        },
        axisTicks: {
          show: false,
        },
      },
      yaxis: {
        labels: {
          show: false,
        },
      },
      grid: {
        show: false,
      },
      tooltip: {
        enabled: false,
      },
      legend: {
        show: false,
      },
    },
  };

  return (
    <Card sx={chartCardStyles.card(sx)}>
      <CardContent sx={chartCardStyles.cardContent}>
        {content && (
          <Typography
            variant="body2"
            color="grey.400"
            sx={chartCardStyles.contentText}
          >
            {content}
          </Typography>
        )}
        <Typography
          variant="h5"
          component="div"
          color={resolvedColors}
          sx={chartCardStyles.titleText}
        >
          {title}
        </Typography>
      </CardContent>
      <ReactApexChart
        options={chartData.options}
        series={chartData.series}
        type="area"
        height={70}
        width={150}
      />
    </Card>
  );
};

export default ChartCard;
