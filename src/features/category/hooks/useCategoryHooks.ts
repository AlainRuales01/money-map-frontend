import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { categoryService } from '@featuresCategory/services/categoryService';
import { useAlert } from '@/components/context/AlertContext';
import { mapApiErrorToAlert } from '@/utils/moneyMapApiUtil';
import type { AddCategoryRequestDTO, GetCategoryBasicInfoRequestDTO, GetCategoryUpdateInfoRequestDTO } from '@/types/services/category';
import type { UpdateCategoryRequestDTO } from '@/types/services/category/request/UpdateCategoryRequestDTO';
import { MONEY_MAP_KEY_CONSTANTS } from '@/constants/moneyMapKeys';
import { QUERY_CACHE_TIMES } from '@/constants/queryCacheTimes';

const CATEGORIES_KEY = MONEY_MAP_KEY_CONSTANTS.CATEGORIES;

export const useCategoriesBasicInfoQuery = ({ categoryName, categoryTypeId, onlyActive }: GetCategoryBasicInfoRequestDTO) => {
    return useQuery({
        queryKey: [CATEGORIES_KEY, 'basicInfo', { categoryName, categoryTypeId, onlyActive }],
        queryFn: () => categoryService.getCategoryBasicInfo({ categoryName, categoryTypeId, onlyActive })
    });
}

export const useCategoriesUpdateInfoQuery = ({ id }: GetCategoryUpdateInfoRequestDTO) => {
    return useQuery({
        queryKey: [CATEGORIES_KEY, 'updateInfo', { id }],
        queryFn: () => categoryService.getCategoryUpdateInfo({ id })
    });
}

export const useAddCategoryMutation = () => {
    const queryClient = useQueryClient();
    const { showAlert } = useAlert();
    
    return useMutation({
        mutationKey: [CATEGORIES_KEY, 'addCategory'],
        mutationFn: (category: AddCategoryRequestDTO) => categoryService.addCategory(category),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [CATEGORIES_KEY] });
            showAlert({ message: "Category added successfully", type: "success" });
        },
        onError: (error: unknown) => {
            showAlert(mapApiErrorToAlert(error));
        }
    });
}

export const useUpdateCategoryMutation = () => {
    const queryClient = useQueryClient();
    const { showAlert } = useAlert();
    
    return useMutation({
        mutationKey: [CATEGORIES_KEY, 'updateCategory'],
        mutationFn: (category: UpdateCategoryRequestDTO) => categoryService.updateCategory(category),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [CATEGORIES_KEY] });
            showAlert({ message: "Category updated successfully", type: "success" });
        },
        onError: (error: unknown) => {
            showAlert(mapApiErrorToAlert(error));
        }
    });
}

export const useCategoriesDropDownOptionsQuery = () => {
    return useQuery({
        queryKey: [CATEGORIES_KEY, 'dropDownOptions'],
        queryFn: () => categoryService.getCategoryDropDownOptions(),
        ...QUERY_CACHE_TIMES.STATIC_REFERENCE,
    });
}
