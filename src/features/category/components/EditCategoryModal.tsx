import { useAlert } from '@/components/context/AlertContext';

import { useEffect } from "react";
import { mapApiErrorToAlert } from '@/utils/moneyMapApiUtil';
import { useCategoriesUpdateInfoQuery } from '@featuresCategory/hooks/useCategoryHooks';
import EditCategoryForm from '@featuresCategory/components/EditCategoryForm';

interface EditCategoryModalProps {
    id: string;
    onClose: () => void;
}

const EditCategoryModal = ({id, onClose}: EditCategoryModalProps) => {

    const { data: categoryData, isError: isCategoryError, error: categoryError, isLoading: isCategoryLoading } = useCategoriesUpdateInfoQuery({ id });

    const { showAlert } = useAlert();

    useEffect(() => {
        if (isCategoryError) {
            showAlert(mapApiErrorToAlert(categoryError));
            onClose();
        }
    }, [isCategoryError, categoryError, showAlert, onClose]);


    if (isCategoryLoading) {
        return null; // Or a loading spinner modal backdrop
    }

    if (isCategoryError || !categoryData) {
        return null;
    }
    
    return (
        <EditCategoryForm
            id={id}
            name={categoryData.name}
            description={categoryData.description}
            typeId={categoryData.categoryTypeId}
            isActive={categoryData.isActive}
            onClose={onClose}
        />
    )
    
};

export default EditCategoryModal;